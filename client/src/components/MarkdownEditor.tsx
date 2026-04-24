import { motion } from 'framer-motion';
import { useState } from 'react';
import { Bold, Italic, Code, Heading2, List, Link2, Eye, Edit2 } from 'lucide-react';

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function MarkdownEditor({
  value,
  onChange,
  placeholder = 'Write your notes here... Use Markdown for formatting.',
}: MarkdownEditorProps) {
  const [isPreview, setIsPreview] = useState(false);

  const insertMarkdown = (before: string, after: string = '') => {
    const textarea = document.querySelector('textarea[data-markdown-editor]') as HTMLTextAreaElement;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = value.substring(start, end) || 'text';
    const newValue =
      value.substring(0, start) + before + selectedText + after + value.substring(end);

    onChange(newValue);

    // Reset cursor position
    setTimeout(() => {
      textarea.selectionStart = textarea.selectionEnd = start + before.length + selectedText.length;
      textarea.focus();
    }, 0);
  };

  const formatMarkdown = (text: string) => {
    return text
      .replace(/^### (.*?)$/gm, '<h3 class="text-lg font-bold text-foreground mb-2">$1</h3>')
      .replace(/^## (.*?)$/gm, '<h2 class="text-xl font-bold text-foreground mb-3">$1</h2>')
      .replace(/^# (.*?)$/gm, '<h1 class="text-2xl font-bold text-foreground mb-4">$1</h1>')
      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold">$1</strong>')
      .replace(/\*(.*?)\*/g, '<em class="italic">$1</em>')
      .replace(/`(.*?)`/g, '<code class="bg-background px-2 py-1 rounded font-mono text-sm">$1</code>')
      .replace(/\n/g, '<br />');
  };

  const toolbarButtons = [
    {
      icon: Bold,
      label: 'Bold',
      onClick: () => insertMarkdown('**', '**'),
    },
    {
      icon: Italic,
      label: 'Italic',
      onClick: () => insertMarkdown('*', '*'),
    },
    {
      icon: Code,
      label: 'Code',
      onClick: () => insertMarkdown('`', '`'),
    },
    {
      icon: Heading2,
      label: 'Heading',
      onClick: () => insertMarkdown('## ', ''),
    },
    {
      icon: List,
      label: 'List',
      onClick: () => insertMarkdown('\n- ', ''),
    },
    {
      icon: Link2,
      label: 'Link',
      onClick: () => insertMarkdown('[', '](url)'),
    },
  ];

  return (
    <motion.div
      className="w-full rounded-lg border border-border overflow-hidden"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Toolbar */}
      <div className="flex items-center justify-between gap-2 p-3 bg-background border-b border-border flex-wrap">
        <div className="flex gap-1">
          {toolbarButtons.map((btn) => {
            const Icon = btn.icon;
            return (
              <motion.button
                key={btn.label}
                onClick={btn.onClick}
                className="p-2 hover:bg-accent/10 rounded transition-colors text-foreground/70 hover:text-accent"
                title={btn.label}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon size={18} />
              </motion.button>
            );
          })}
        </div>

        <motion.button
          onClick={() => setIsPreview(!isPreview)}
          className={`flex items-center gap-2 px-3 py-1.5 rounded text-sm font-semibold transition-all ${
            isPreview
              ? 'bg-accent text-accent-foreground'
              : 'bg-background border border-border text-foreground hover:border-accent'
          }`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {isPreview ? (
            <>
              <Eye size={16} />
              Preview
            </>
          ) : (
            <>
              <Edit2 size={16} />
              Edit
            </>
          )}
        </motion.button>
      </div>

      {/* Editor/Preview */}
      {isPreview ? (
        <motion.div
          className="p-4 bg-card min-h-48 text-foreground prose prose-sm dark:prose-invert max-w-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
        >
          {value ? (
            <div
              dangerouslySetInnerHTML={{ __html: formatMarkdown(value) }}
              className="space-y-2"
            />
          ) : (
            <p className="text-foreground/50 italic">Nothing to preview yet...</p>
          )}
        </motion.div>
      ) : (
        <textarea
          data-markdown-editor
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full p-4 bg-card text-foreground placeholder-foreground/50 focus:outline-none resize-none min-h-48 font-mono text-sm"
        />
      )}

      {/* Helper Text */}
      <div className="px-4 py-2 bg-background border-t border-border text-xs text-foreground/60">
        <p>
          <strong>Markdown:</strong> **bold** *italic* `code` ## heading [link](url)
        </p>
      </div>
    </motion.div>
  );
}
