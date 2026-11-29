import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
const ConfirmContext = createContext(null);
export function useConfirm() { return useContext(ConfirmContext); }
export function ConfirmProvider({ children }) {
  const [message, setMessage] = useState(null);
  const dialog = useRef(null);
  const resolver = useRef(null);
  const confirm = useCallback((text) => new Promise((resolve) => { resolver.current = resolve; setMessage(text); }), []);
  const finish = (result) => { const resolve = resolver.current; resolver.current = null; setMessage(null); resolve?.(result); };
  useEffect(() => { if (message && dialog.current && !dialog.current.open) dialog.current.showModal(); else if (!message && dialog.current?.open) dialog.current.close(); }, [message]);
  return <ConfirmContext.Provider value={confirm}>{children}<dialog ref={dialog} onCancel={(event) => { event.preventDefault(); finish(false); }} aria-labelledby="confirm-title" aria-describedby="confirm-message" className="m-auto w-[calc(100%-2rem)] max-w-md rounded-3xl border border-[var(--dialog-border)] bg-[var(--dialog-surface)] p-6 text-[var(--dialog-text)] shadow-xl backdrop:bg-black/50" style={{'--dialog-border': 'var(--border)', '--dialog-surface': 'var(--surface)', '--dialog-text': 'var(--text-main)'}}><h2 id="confirm-title" className="text-xl font-bold">Please confirm</h2><p id="confirm-message" className="mt-3 leading-6">{message}</p><div className="mt-6 flex flex-wrap justify-end gap-3"><button type="button" onClick={() => finish(false)} className="rounded-xl border border-current px-4 py-2 font-semibold">Cancel</button><button type="button" onClick={() => finish(true)} className="rounded-xl bg-emerald-800 px-4 py-2 font-semibold text-white hover:bg-emerald-900">Confirm</button></div></dialog></ConfirmContext.Provider>;
}
