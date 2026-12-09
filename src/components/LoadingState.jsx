import YarnLoader from './YarnLoader.jsx';

export default function LoadingState({label='Loading'}) {
  return <div role="status" aria-live="polite" className="loom-loading-state">
    <YarnLoader/>
    <span className="loom-loading-copy"><span className="loom-loading-label">{label}<span className="sr-only">, please wait.</span></span><span className="loom-loading-note">Knitting things together. Just a moment.</span></span>
  </div>;
}
