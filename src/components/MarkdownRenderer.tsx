import React from 'react';

interface MarkdownRendererProps {
  content: string;
}

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
  // Simple custom parser for markdown to render nicely with tailwind classes
  const lines = content.split('\n');
  let inList = false;
  const renderedElements: React.ReactNode[] = [];

  const parseInlineMarkdown = (text: string) => {
    // Regex for bold **text**
    const boldRegex = /\*\*(.*?)\*\*/g;
    // Regex for code `text`
    const codeRegex = /`(.*?)`/g;

    let parts: React.ReactNode[] = [text];

    // Bold replacement
    parts = parts.flatMap((part) => {
      if (typeof part !== 'string') return part;
      const elements: React.ReactNode[] = [];
      let lastIndex = 0;
      let match;

      // Re-run regex on string
      const localBoldRegex = /\*\*(.*?)\*\*/g;
      while ((match = localBoldRegex.exec(part)) !== null) {
        if (match.index > lastIndex) {
          elements.push(part.substring(lastIndex, match.index));
        }
        elements.push(
          <strong key={`bold-${match.index}`} className="font-semibold text-gray-900 dark:text-white">
            {match[1]}
          </strong>
        );
        lastIndex = localBoldRegex.lastIndex;
      }

      if (lastIndex < part.length) {
        elements.push(part.substring(lastIndex));
      }

      return elements.length > 0 ? elements : [part];
    });

    // Code replacement
    parts = parts.flatMap((part) => {
      if (typeof part !== 'string') return part;
      const elements: React.ReactNode[] = [];
      let lastIndex = 0;
      let match;

      const localCodeRegex = /`(.*?)`/g;
      while ((match = localCodeRegex.exec(part)) !== null) {
        if (match.index > lastIndex) {
          elements.push(part.substring(lastIndex, match.index));
        }
        elements.push(
          <code key={`code-${match.index}`} className="px-1.5 py-0.5 font-mono text-xs text-rose-600 bg-rose-50 rounded border border-rose-100 dark:bg-rose-950/30 dark:border-rose-900/40 dark:text-rose-400">
            {match[1]}
          </code>
        );
        lastIndex = localCodeRegex.lastIndex;
      }

      if (lastIndex < part.length) {
        elements.push(part.substring(lastIndex));
      }

      return elements.length > 0 ? elements : [part];
    });

    return parts;
  };

  const listItems: React.ReactNode[] = [];

  lines.forEach((line, idx) => {
    const trimmed = line.trim();

    // End list if line is not a list item
    if (!trimmed.startsWith('* ') && !trimmed.startsWith('- ') && !trimmed.startsWith('1. ') && inList) {
      inList = false;
      renderedElements.push(
        <ul key={`list-${idx}`} className="pl-6 mb-4 space-y-1.5 list-disc text-gray-700 dark:text-gray-300">
          {[...listItems]}
        </ul>
      );
      listItems.length = 0;
    }

    // Headers
    if (trimmed.startsWith('### ')) {
      renderedElements.push(
        <h4 key={`h3-${idx}`} className="mt-5 mb-2.5 text-lg font-bold text-gray-900 dark:text-white first:mt-0">
          {parseInlineMarkdown(trimmed.substring(4))}
        </h4>
      );
    } else if (trimmed.startsWith('## ')) {
      renderedElements.push(
        <h3 key={`h2-${idx}`} className="mt-6 mb-3 text-xl font-bold border-b border-gray-100 pb-1 text-gray-900 dark:text-white first:mt-0">
          {parseInlineMarkdown(trimmed.substring(3))}
        </h3>
      );
    } else if (trimmed.startsWith('# ')) {
      renderedElements.push(
        <h2 key={`h1-${idx}`} className="mt-8 mb-4 text-2xl font-extrabold text-gray-900 dark:text-white first:mt-0">
          {parseInlineMarkdown(trimmed.substring(2))}
        </h2>
      );
    }
    // Lists
    else if (trimmed.startsWith('* ') || trimmed.startsWith('- ')) {
      inList = true;
      listItems.push(
        <li key={`li-${idx}`} className="text-sm">
          {parseInlineMarkdown(trimmed.substring(2))}
        </li>
      );
    } else if (trimmed.startsWith('1. ')) {
      inList = true;
      listItems.push(
        <li key={`li-num-${idx}`} className="list-decimal text-sm ml-1">
          {parseInlineMarkdown(trimmed.substring(3))}
        </li>
      );
    }
    // Empty line
    else if (trimmed === '') {
      renderedElements.push(<div key={`space-${idx}`} className="h-2" />);
    }
    // Blockquote
    else if (trimmed.startsWith('> ')) {
      renderedElements.push(
        <blockquote key={`quote-${idx}`} className="pl-4 py-1.5 my-3 border-l-4 border-emerald-500 bg-emerald-50/50 text-emerald-800 rounded-r dark:bg-emerald-950/10 dark:text-emerald-300">
          {parseInlineMarkdown(trimmed.substring(2))}
        </blockquote>
      );
    }
    // Normal paragraphs
    else {
      renderedElements.push(
        <p key={`p-${idx}`} className="mb-3 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
          {parseInlineMarkdown(line)}
        </p>
      );
    }
  });

  // If we ended file but still in list, flush list items
  if (inList && listItems.length > 0) {
    renderedElements.push(
      <ul key="list-end" className="pl-6 mb-4 space-y-1.5 list-disc text-gray-700 dark:text-gray-300">
        {[...listItems]}
      </ul>
    );
  }

  return <div className="prose max-w-none">{renderedElements}</div>;
}
