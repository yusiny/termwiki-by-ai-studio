import React from 'react';

interface DiffViewerProps {
  oldText: string;
  newText: string;
}

interface DiffToken {
  type: 'added' | 'removed' | 'unchanged';
  value: string;
}

export default function DiffViewer({ oldText, newText }: DiffViewerProps) {
  // Helper to split text into words and whitespaces
  const tokenize = (text: string) => {
    // Split keeping spaces as tokens to reconstruct the text accurately
    return text.split(/(\s+)/).filter(Boolean);
  };

  const oldTokens = tokenize(oldText);
  const newTokens = tokenize(newText);

  // Simple Longest Common Subsequence (LCS) table computation
  const m = oldTokens.length;
  const n = newTokens.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (oldTokens[i - 1] === newTokens[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }

  // Backtrack to generate diff tokens
  const diffs: DiffToken[] = [];
  let i = m;
  let j = n;

  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && oldTokens[i - 1] === newTokens[j - 1]) {
      diffs.unshift({ type: 'unchanged', value: oldTokens[i - 1] });
      i--;
      j--;
    } else if (j > 0 && (i === 0 || dp[i][j - 1] >= dp[i - 1][j])) {
      diffs.unshift({ type: 'added', value: newTokens[j - 1] });
      j--;
    } else if (i > 0 && (j === 0 || dp[i][j - 1] < dp[i - 1][j])) {
      diffs.unshift({ type: 'removed', value: oldTokens[i - 1] });
      i--;
    }
  }

  // Group contiguous tokens of the same type for better rendering
  const mergedDiffs: DiffToken[] = [];
  diffs.forEach((item) => {
    if (mergedDiffs.length > 0 && mergedDiffs[mergedDiffs.length - 1].type === item.type) {
      mergedDiffs[mergedDiffs.length - 1].value += item.value;
    } else {
      mergedDiffs.push({ ...item });
    }
  });

  return (
    <div className="p-4 bg-gray-50 border border-gray-100 rounded-lg font-mono text-sm leading-relaxed whitespace-pre-wrap dark:bg-gray-900/50 dark:border-gray-800/80">
      <div className="flex items-center gap-4 mb-3 text-xs text-gray-500 font-sans border-b border-gray-100 pb-2 dark:border-gray-800">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-red-100 border border-red-200 dark:bg-red-950/40 dark:border-red-900 inline-block"></span>
          <span>삭제됨 (Old)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-emerald-100 border border-emerald-200 dark:bg-emerald-950/40 dark:border-emerald-900 inline-block"></span>
          <span>추가됨 (New)</span>
        </div>
      </div>
      <div>
        {mergedDiffs.map((token, index) => {
          if (token.type === 'added') {
            return (
              <ins
                key={index}
                className="bg-emerald-100 text-emerald-800 px-1 py-0.5 rounded border-b-2 border-emerald-300 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800 no-underline"
              >
                {token.value}
              </ins>
            );
          } else if (token.type === 'removed') {
            return (
              <del
                key={index}
                className="bg-red-100 text-red-800 px-1 py-0.5 rounded border-b-2 border-red-300 dark:bg-red-950/40 dark:text-red-300 dark:border-red-800 line-through"
              >
                {token.value}
              </del>
            );
          } else {
            return <span key={index} className="text-gray-700 dark:text-gray-300">{token.value}</span>;
          }
        })}
      </div>
    </div>
  );
}
