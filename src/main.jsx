import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import '../style.css';

function App() {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = '/wardrobe.js';
    script.defer = true;
    document.body.appendChild(script);
    return () => script.remove();
  }, []);

  return <>
    <section className="rack-section">
      <div className="stage-wrap" id="stageWrap"><div className="stage" id="stage"><div className="rail"><span className="bracket left" /><span className="bracket right" /></div><div className="items" id="items" /></div></div>
      <div className="caption" id="caption"><span id="capName" /><span className="cap-price" id="capPrice" /></div>
      <p className="hint">Hover a piece to turn it around · Click to take it down</p>
      <p className="credit">© 2026 Smile Fashion · All rights reserved</p>
    </section>
    <section className="detail" id="detail" aria-hidden="true">
      <button className="close" id="close" type="button" aria-label="Back to the rail"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg></button>
      <div className="d-info"><div className="card-label" id="dCard"><div className="cl-head"><span>No. <b id="dIdx" /> / <span id="dCount" /></span><span className="cl-price" id="dPrice" /></div><h2 className="cl-title" id="dName" /><p className="cl-desc" id="dDesc" /><div className="cl-row"><div className="seg" id="seg" data-v="front" role="tablist"><button type="button" className="seg-btn on" data-view="front" role="tab" aria-selected="true">Front</button><button type="button" className="seg-btn" data-view="back" role="tab" aria-selected="false">Back</button></div><div className="swatch"><i id="dSwatch" /><span id="dColour" /></div></div><p className="cl-label">Choose a size</p><div className="sizes" id="dSizes" /><dl className="specs" id="dSpecs" /><button className="add" id="add" type="button"><span id="addText">Add to bag</span><span className="add-end"><span id="dAddPrice" /><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span></button></div>
        <div className="pager"><button type="button" id="prev" aria-label="Previous piece">←</button><span id="pagerText" /><button type="button" id="next" aria-label="Next piece">→</button></div>
      </div>
      <div className="d-stage"><span className="d-num" id="dNum" aria-hidden="true" /><div className="d-hang" id="dHang"><div className="wire" id="wire" /><div className="d-hook" id="dHook" /><div className="d-imgs" id="dImgs"><img className="d-front" id="dFront" alt="" /><img className="d-back" id="dBack" alt="" /></div></div></div>
    </section>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
