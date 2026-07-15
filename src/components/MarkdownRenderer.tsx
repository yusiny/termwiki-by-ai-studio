import React from 'react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface MarkdownRendererProps {
  content: string;
}

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
  return (
    <div className="markdown-body select-text">
      <Markdown
        remarkPlugins={[remarkGfm]}
        components={{
          // Custom head elements with Space Grotesk feel (font-display)
          h1: ({ children }) => (
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-zinc-100 mt-6 mb-3 font-display tracking-tight">
              {children}
            </h2>
          ),
          h2: ({ children }) => (
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-zinc-100 mt-5 mb-2.5 font-display tracking-tight border-b border-slate-150/80 dark:border-zinc-800/80 pb-1">
              {children}
            </h3>
          ),
          h3: ({ children }) => (
            <h4 className="text-base sm:text-lg font-bold text-slate-800 dark:text-zinc-200 mt-4 mb-2 font-display">
              {children}
            </h4>
          ),
          p: ({ children }) => (
            <p className="text-sm leading-relaxed text-slate-600 dark:text-zinc-300 mb-4 font-sans">
              {children}
            </p>
          ),
          ul: ({ children }) => (
            <ul className="list-disc pl-5 mb-4 space-y-1.5 text-slate-600 dark:text-zinc-300 text-sm font-sans">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal pl-5 mb-4 space-y-1.5 text-slate-600 dark:text-zinc-300 text-sm font-sans">
              {children}
            </ol>
          ),
          li: ({ children }) => (
            <li className="text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
              {children}
            </li>
          ),
          blockquote: ({ children }) => (
            <blockquote className="pl-4 py-2 my-4 border-l-4 border-indigo-500 bg-indigo-50/30 text-indigo-900 rounded-r dark:bg-indigo-950/20 dark:text-indigo-300 dark:border-indigo-400 font-sans text-sm italic">
              {children}
            </blockquote>
          ),
          strong: ({ children }) => (
            <strong className="font-extrabold text-slate-900 dark:text-zinc-100">
              {children}
            </strong>
          ),
          code: ({ node, className, children, ...props }) => {
            const match = /language-(\w+)/.exec(className || '');
            const isInline = !match && !String(children).includes('\n');
            
            if (isInline) {
              return (
                <code className="px-1.5 py-0.5 font-mono text-xs text-indigo-600 bg-indigo-50 rounded border border-indigo-100/60 dark:bg-indigo-950/30 dark:border-indigo-900/40 dark:text-indigo-400">
                  {children}
                </code>
              );
            }

            return (
              <pre className="p-4 my-4 font-mono text-xs bg-slate-950 text-slate-200 rounded-xl overflow-x-auto border border-slate-800 shadow-inner">
                <code className={className} {...props}>
                  {children}
                </code>
              </pre>
            );
          },
          // Custom beautifully styled table components according to the Linear Design System
          table: ({ children }) => (
            <div className="w-full overflow-x-auto my-5 rounded-xl border border-slate-250/60 dark:border-zinc-800 shadow-sm">
              <table className="min-w-full divide-y divide-slate-200 dark:divide-zinc-800 text-sm">
                {children}
              </table>
            </div>
          ),
          thead: ({ children }) => (
            <thead className="bg-slate-50/50 dark:bg-zinc-950/40">
              {children}
            </thead>
          ),
          tbody: ({ children }) => (
            <tbody className="divide-y divide-slate-100 dark:divide-zinc-850 bg-white dark:bg-zinc-900/20">
              {children}
            </tbody>
          ),
          tr: ({ children }) => (
            <tr className="hover:bg-slate-50/20 dark:hover:bg-zinc-800/10 transition-colors">
              {children}
            </tr>
          ),
          th: ({ children }) => (
            <th className="px-4 py-3 text-left text-xs font-bold font-mono uppercase tracking-wider text-slate-700 dark:text-zinc-300">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="px-4 py-3 text-sm text-slate-600 dark:text-zinc-300 align-middle">
              {children}
            </td>
          ),
          a: ({ href, children }) => (
            <a 
              href={href} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-indigo-600 dark:text-indigo-400 hover:underline font-medium"
            >
              {children}
            </a>
          ),
        }}
      >
        {content}
      </Markdown>
    </div>
  );
}
