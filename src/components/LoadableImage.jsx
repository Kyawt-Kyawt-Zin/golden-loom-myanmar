import YarnLoader from "./YarnLoader.jsx";
import { useState } from "react";
import { ImageIcon, RefreshCw } from "lucide-react";

function ImageContent({ src, alt, className, imageClassName = "", loading, retry = true }) {
  const [status, setStatus] = useState(src ? "loading" : "error");
  const [attempt, setAttempt] = useState(0);
  return <span className={`relative block overflow-hidden ${className}`}>
    {status !== "loaded" && <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[var(--surface-muted)] text-sm text-[var(--text-muted)]" role="status">
      {status === "loading" ? <YarnLoader compact /> : <ImageIcon aria-hidden="true" size={24} />}
      <span>{status === "loading" ? "Loading image…" : "Image unavailable"}</span>
      {status === "error" && retry && src && <button type="button" className="inline-flex items-center gap-1 rounded-lg border border-[var(--brand)] px-3 py-1 font-semibold text-[var(--brand)]" onClick={(event) => { event.preventDefault(); event.stopPropagation(); setStatus("loading"); setAttempt((value) => value + 1); }}><RefreshCw aria-hidden="true" size={14} /> Try again</button>}
    </span>}
    <img key={attempt} src={src} alt={alt} loading={loading} onLoad={() => setStatus("loaded")} onError={() => setStatus("error")} className={`absolute inset-0 h-full w-full ${imageClassName} ${status === "loaded" ? "opacity-100" : "opacity-0"}`} />
  </span>;
}
export default function LoadableImage(props) { return <ImageContent key={props.src} {...props} />; }
