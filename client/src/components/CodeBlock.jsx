import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import Prism from 'prismjs'; // core already bundles markup, css and javascript grammars
import 'prismjs/themes/prism-tomorrow.css';

const grammar = { html: 'markup', css: 'css', js: 'javascript' };

export default function CodeBlock({ code, lang = 'html' }) {
  const [copied, setCopied] = useState(false);
  const g = grammar[lang] || 'markup';
  const html = Prism.highlight(code, Prism.languages[g], g);

  const copy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="relative my-4 overflow-hidden rounded-lg bg-[#2d2d2d]">
      <button onClick={copy} className="absolute right-2 top-2 flex items-center gap-1 rounded bg-white/10 px-2 py-1 text-xs text-slate-200 hover:bg-white/20">
        {copied ? <Check size={13} /> : <Copy size={13} />} {copied ? 'Copied' : 'Copy code'}
      </button>
      <pre className="m-0 overflow-x-auto p-4 pt-10 font-mono text-sm leading-relaxed text-slate-100">
        <code dangerouslySetInnerHTML={{ __html: html }} />
      </pre>
    </div>
  );
}
