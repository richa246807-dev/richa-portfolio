import { useMemo, useState } from "react";
import { Play, Copy, Check, Terminal, BookOpen } from "lucide-react";
import { technologies } from "../data/portfolio";

export default function CodeLab() {
  const [selected, setSelected] = useState("Node.js");
  const [code, setCode] = useState(technologies.find(t => t.name === "Node.js")!.code);
  const [copied, setCopied] = useState(false);
  const [ran, setRan] = useState(false);
  const active = useMemo(() => technologies.find(t => t.name === selected)!, [selected]);

  const choose = (name: string) => {
    const item = technologies.find(t => t.name === name)!;
    setSelected(name);
    setCode(item.code);
    setRan(false);
  };

  const copyCode = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="lab-layout">
      <aside className="tech-list">
        {technologies.map((tech) => (
          <button key={tech.name} className={`tech-option ${selected === tech.name ? "active" : ""}`} onClick={() => choose(tech.name)}>
            <span>{tech.name}</span><small>{tech.group}</small>
          </button>
        ))}
      </aside>
      <div className="lab-main">
        <div className="lab-heading">
          <div><span className="eyebrow">PRACTICE PLAYGROUND</span><h3>{active.name} <span className="status-dot" /></h3></div>
          <span className="level-tag">{active.level}</span>
        </div>
        <div className="topic-row">{active.topics.map(topic => <span key={topic}>{topic}</span>)}</div>
        <div className="editor-window">
          <div className="editor-top"><div className="window-dots"><i/><i/><i/></div><span>{active.name.toLowerCase().replaceAll(".", "-")}-practice</span><button onClick={copyCode} aria-label="Copy code">{copied ? <Check size={15}/> : <Copy size={15}/>} {copied ? "Copied" : "Copy"}</button></div>
          <textarea spellCheck={false} value={code} onChange={e => { setCode(e.target.value); setRan(false); }} aria-label="Practice code editor" />
          <div className="editor-bottom"><span>Editable learning example · {code.split("\n").length} lines</span><button className="run-button" onClick={() => setRan(true)}><Play size={14} fill="currentColor"/> Show expected output</button></div>
        </div>
        <div className="output-card">
          <div className="output-title"><Terminal size={16}/> OUTPUT <span>{ran ? "EXAMPLE RESULT" : "PREVIEW"}</span></div>
          <pre>{active.output}</pre>
        </div>
        <div className="explain-card"><BookOpen size={17}/><div><strong>What this demonstrates</strong><p>{active.explanation}</p></div></div>
        <p className="lab-note">Note: The button displays the documented example output; it does not execute every language. Use the editor to practise, modify and copy the code.</p>
      </div>
    </div>
  );
}
