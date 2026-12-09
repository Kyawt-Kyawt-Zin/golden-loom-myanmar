import './yarn-loader.css';

function YarnBall({kind, x, fill, thread}) {
  return <g transform={`translate(${x} 38)`}>
    <g className={`loom-yarn-ball loom-yarn-ball--${kind}`}>
      <circle cx="0" cy="0" r="19" fill={fill} stroke={thread} strokeWidth="1.5"/>
      <g fill="none" stroke={thread} strokeWidth="1.5" strokeLinecap="round">
        <path d="M-17-8C-5-6 5 3 10 15M-18-2C-7 0 0 7 4 18M-15 7C-9 8-5 13-4 18M-10-16C-1-15 11-7 17 3M-2-19C7-16 15-10 18-4"/>
        <path d="M-15-11C-18 0-8 15 5 18M-7-17C-10-3 1 10 13 13M1-18C-1-8 8 3 18 5"/>
        <path d="M-13 14C-25 20-26 27-16 28S-1 26 2 30"/>
        {kind==='wool' && <path d="M-20-5l-3-2M-16-14l-2-3M-7-20l-1-3M6-20l1-3M17-13l3-2M21-2l3-1M18 10l3 2M-20 7l-3 1" opacity=".6"/>}
        {kind==='cotton' && <path d="M-14-8Q-12-15-6-14M6 10Q12 9 14 3" strokeWidth="2.5" opacity=".45"/>}
      </g>
    </g>
    <ellipse className={`loom-yarn-shadow loom-yarn-shadow--${kind}`} cx="0" cy="32" rx="15" ry="2" fill="currentColor" opacity=".1"/>
  </g>;
}

export default function YarnLoader({compact=false}) {
  return <span className={`loom-yarn-loader${compact?' loom-yarn-loader--compact':''}`} aria-hidden="true">
    <svg viewBox="0 0 180 94" fill="none" focusable="false">
      <g className="loom-knitting-needles" stroke="#aa8247" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M53 12L132 76L127 69M127 12L48 76L53 69"/>
        <circle cx="50" cy="10" r="4" fill="#e2c58a" strokeWidth="1.5"/>
        <circle cx="130" cy="10" r="4" fill="#e2c58a" strokeWidth="1.5"/>
      </g>
      <YarnBall kind="wool" x={35} fill="#ebdfc5" thread="#a68b5f"/>
      <YarnBall kind="cotton" x={90} fill="#f9f5e9" thread="#b6ab8d"/>
      <YarnBall kind="acrylic" x={145} fill="#456c58" thread="#b3c6a9"/>
    </svg>
  </span>;
}
