import { useState, useRef, useCallback } from 'react';
import {
  Bold,
  Italic,
  List,
  ListOrdered,
  Link2,
  Heading2,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Toggle } from '@/components/ui/toggle';

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export function RichTextEditor({
  value,
  onChange,
  placeholder = 'Write your description...',
  className,
}: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const [activeFormats, setActiveFormats] = useState<Set<string>>(new Set());

  const execCommand = useCallback((command: string, value?: string) => {
    document.execCommand(command, false, value);
    editorRef.current?.focus();
    updateActiveFormats();
  }, []);

  const updateActiveFormats = useCallback(() => {
    const formats = new Set<string>();
    if (document.queryCommandState('bold')) formats.add('bold');
    if (document.queryCommandState('italic')) formats.add('italic');
    if (document.queryCommandState('insertUnorderedList')) formats.add('ul');
    if (document.queryCommandState('insertOrderedList')) formats.add('ol');
    setActiveFormats(formats);
  }, []);

  const handleInput = useCallback(() => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
      updateActiveFormats();
    }
  }, [onChange, updateActiveFormats]);

  const handleKeyDown = useCallback(() => {
    updateActiveFormats();
  }, [updateActiveFormats]);

  const insertLink = useCallback(() => {
    const url = prompt('Enter URL:');
    if (url) {
      execCommand('createLink', url);
    }
  }, [execCommand]);

  const tools = [
    { icon: Bold, command: 'bold', label: 'Bold' },
    { icon: Italic, command: 'italic', label: 'Italic' },
    { icon: Heading2, command: 'formatBlock', value: 'h2', label: 'Heading' },
    { icon: List, command: 'insertUnorderedList', label: 'Bullet List' },
    { icon: ListOrdered, command: 'insertOrderedList', label: 'Numbered List' },
    { icon: Link2, command: 'link', label: 'Link', action: insertLink },
  ];

  return (
    <div
      className={cn(
        'border border-border rounded-lg overflow-hidden bg-muted/30',
        'focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 focus-within:ring-offset-background',
        className
      )}
    >
      {/* Toolbar */}
      <div className="flex items-center gap-1 p-2 border-b border-border bg-muted/50">
        {tools.map((tool) => (
          <Toggle
            key={tool.command}
            size="sm"
            pressed={activeFormats.has(tool.command)}
            onPressedChange={() => {
              if (tool.action) {
                tool.action();
              } else {
                execCommand(tool.command, tool.value);
              }
            }}
            aria-label={tool.label}
            className="h-8 w-8 p-0 data-[state=on]:bg-primary/20 data-[state=on]:text-primary"
          >
            <tool.icon className="w-4 h-4" />
          </Toggle>
        ))}
      </div>

      {/* Editor */}
      <div
        ref={editorRef}
        contentEditable
        onInput={handleInput}
        onKeyDown={handleKeyDown}
        onMouseUp={updateActiveFormats}
        className={cn(
          'min-h-[200px] p-4 outline-none',
          'prose prose-invert prose-sm max-w-none',
          'prose-headings:text-foreground prose-headings:font-semibold',
          'prose-p:text-foreground prose-p:my-2',
          'prose-a:text-primary prose-a:no-underline hover:prose-a:underline',
          'prose-ul:my-2 prose-ol:my-2',
          'prose-li:text-foreground'
        )}
        dangerouslySetInnerHTML={{ __html: value }}
        data-placeholder={placeholder}
        style={{
          minHeight: '200px',
        }}
      />

      <style>{`
        [contenteditable]:empty:before {
          content: attr(data-placeholder);
          color: hsl(var(--muted-foreground));
          pointer-events: none;
        }
      `}</style>
    </div>
  );
}
