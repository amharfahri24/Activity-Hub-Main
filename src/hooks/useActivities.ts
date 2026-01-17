import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

export interface Activity {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  image_url: string | null;
  status: "draft" | "published" | "archived";
  created_at: string;
  updated_at: string;
}

export interface ActivityFormData {
  title: string;
  description?: string;
  image_url?: string;
  status: "draft" | "published" | "archived";
}

export const useActivities = () => {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  const activitiesQuery = useQuery({
    queryKey: ["activities"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("activities")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data as Activity[];
    },
    enabled: !!user,
  });

  const createActivity = useMutation({
    mutationFn: async (formData: ActivityFormData) => {
      if (!user) throw new Error("User not authenticated");

      const { data, error } = await supabase
        .from("activities")
        .insert({
          user_id: user.id,
          title: formData.title,
          description: formData.description || null,
          image_url: formData.image_url || null,
          status: formData.status,
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["activities"] });
      toast.success("Activity berhasil dibuat!");
    },
    onError: (error) => {
      toast.error(`Gagal membuat activity: ${error.message}`);
    },
  });

  const updateActivity = useMutation({
    mutationFn: async ({ id, ...formData }: ActivityFormData & { id: string }) => {
      const { data, error } = await supabase
        .from("activities")
        .update({
          title: formData.title,
          description: formData.description || null,
          image_url: formData.image_url || null,
          status: formData.status,
        })
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["activities"] });
      toast.success("Activity berhasil diupdate!");
    },
    onError: (error) => {
      toast.error(`Gagal update activity: ${error.message}`);
    },
  });

  const deleteActivity = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("activities").delete().eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["activities"] });
      toast.success("Activity berhasil dihapus!");
    },
    onError: (error) => {
      toast.error(`Gagal hapus activity: ${error.message}`);
    },
  });

  return {
    activities: activitiesQuery.data || [],
    isLoading: activitiesQuery.isLoading,
    error: activitiesQuery.error,
    createActivity,
    updateActivity,
    deleteActivity,
  };
};
