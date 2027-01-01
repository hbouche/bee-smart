import type { ReactNode } from "react";

// Formato mínimo: "## " subtítulo, "- " lista, "1. " pasos, **negrita** y [texto](https://enlace).
function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\((?:https:\/\/|\/)[^)]+\))/g).map((part, i) => {
    if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) return <a key={i} href={link[2]}>{link[1]}</a>;
    return part;
  });
}

export function PostBody({ lines }: { lines: string[] }) {
  const blocks: ReactNode[] = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const marker = line.startsWith("- ") ? /^- / : /^\d+\. /.test(line) ? /^\d+\. / : null;
    if (line.startsWith("## ")) blocks.push(<h2 key={i}>{line.slice(3)}</h2>);
    else if (marker) {
      const start = i;
      const items = [];
      while (i < lines.length && marker.test(lines[i])) items.push(<li key={i}>{inline(lines[i++].replace(marker, ""))}</li>);
      i--;
      blocks.push(line.startsWith("- ") ? <ul key={start}>{items}</ul> : <ol key={start}>{items}</ol>);
    } else blocks.push(<p key={i}>{inline(line)}</p>);
  }
  return <>{blocks}</>;
}
