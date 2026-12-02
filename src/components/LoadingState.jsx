import { Hourglass } from "lucide-react";

export default function LoadingState({ label = "Loading" }) {
  return (
    <div role="status" aria-live="polite" className="my-5 flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] p-5 text-[var(--text-main)]">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--surface)] text-[var(--accent)] shadow-sm"><Hourglass aria-hidden="true" className="animate-pulse motion-reduce:animate-none" size={21} /></span>
      <span><span className="block font-semibold text-[var(--brand)]">{label}<span className="sr-only">, please wait</span><span aria-hidden="true" className="inline-flex w-6"><span className="loading-dot-one">.</span><span className="loading-dot-two">.</span><span className="loading-dot-three">.</span></span></span><span className="mt-1 block text-sm text-[var(--text-muted)]">Please wait a moment.</span></span>
    </div>
  );
}
