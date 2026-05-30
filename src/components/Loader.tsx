export default function Loader({ hidden }: { hidden: boolean }) {
  return (
    <div className={`loader-overlay${hidden ? ' hidden' : ''}`}>
      <svg className="blueprint-svg" viewBox="0 0 220 160" xmlns="http://www.w3.org/2000/svg">
        {/* Ground line */}
        <line x1="10" y1="145" x2="210" y2="145" className="blueprint-line" />
        {/* Left wall */}
        <line x1="30" y1="145" x2="30" y2="30" className="blueprint-line blueprint-line-2" />
        {/* Right wall */}
        <line x1="190" y1="145" x2="190" y2="30" className="blueprint-line blueprint-line-2" />
        {/* Roof left slope */}
        <line x1="30" y1="30" x2="110" y2="5" className="blueprint-line blueprint-line-3" />
        {/* Roof right slope */}
        <line x1="190" y1="30" x2="110" y2="5" className="blueprint-line blueprint-line-3" />
        {/* Floor line */}
        <line x1="30" y1="100" x2="190" y2="100" className="blueprint-line blueprint-line-4" />
        {/* Door */}
        <rect x="90" y="110" width="40" height="35" className="blueprint-line blueprint-line-5" />
        {/* Left window */}
        <rect x="45" y="55" width="35" height="30" className="blueprint-line blueprint-line-6" />
        {/* Right window */}
        <rect x="140" y="55" width="35" height="30" className="blueprint-line blueprint-line-6" />
        {/* Centre post */}
        <line x1="110" y1="5" x2="110" y2="145" className="blueprint-line blueprint-line-6" strokeDasharray="4 4" strokeWidth="1" />
      </svg>

      <div>
        <div className="loader-title">THAKRAL REALESTATE<br />&amp; CONSTRUCTION</div>
        <div className="loader-sub" style={{ textAlign: 'center', marginTop: 6 }}>SINCE 1990 · PANIPAT, HARYANA</div>
      </div>
    </div>
  );
}
