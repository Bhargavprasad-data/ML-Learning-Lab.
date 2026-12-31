import { useEffect, useRef, useState } from 'react';

export default function BoostDemo() {
  const canvasRef = useRef(null);
  const [fa, setFa] = useState(0.7);
  const [fb, setFb] = useState(0.3);
  const [eta, setEta] = useState(0.3);
  const [trees, setTrees] = useState(3);

  const contrib = [
    (fa - 0.5) * 0.8,
    (0.5 - fb) * 0.55,
    (fa + fb - 0.8) * 0.45,
    (fb - 0.4) * 0.35,
    (fa - 0.6) * 0.25,
  ].slice(0, trees);
  const base = 0.5;
  const score = base + eta * contrib.reduce((s, x) => s + x, 0);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.fillStyle = '#fbfdff';
    ctx.fillRect(0, 0, c.width, c.height);
    let x = 70;
    ctx.fillStyle = '#64748b';
    ctx.font = '12px Arial';
    ctx.fillText('Base score', 20, 40);
    ctx.fillStyle = '#3568d4';
    ctx.fillRect(x, 55, 70, Math.max(5, base * 150));
    ctx.fillStyle = '#64748b';
    ctx.fillText(base.toFixed(2), x + 20, 45);
    x += 100;
    contrib.forEach((v, i) => {
      ctx.fillStyle = v >= 0 ? '#18a477' : '#d64c58';
      const hh = Math.abs(v * eta * 150);
      ctx.fillRect(x, 130 - (v >= 0 ? hh : 0), 55, hh);
      ctx.fillStyle = '#536078';
      ctx.fillText('Tree ' + (i + 1), x - 4, 160);
      ctx.fillText((v * eta).toFixed(2), x, 190);
      x += 80;
    });
    ctx.fillStyle = '#14264d';
    ctx.font = 'bold 15px Arial';
    ctx.fillText('Combined score: ' + score.toFixed(3), 20, 235);
  });

  return (
    <div className="panel">
      <h2>Boosted-tree ensemble: simplified teaching model</h2>
      <p>
        Adjust feature values and learning rate to see how successive tree
        contributions combine.
      </p>
      <div className="controlgrid">
        <div className="control">
          <label>
            Feature A <b id="faV">{fa.toFixed(2)}</b>
          </label>
          <input
            id="fa"
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={fa}
            onChange={(e) => setFa(+e.target.value)}
          />
        </div>
        <div className="control">
          <label>
            Feature B <b id="fbV">{fb.toFixed(2)}</b>
          </label>
          <input
            id="fb"
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={fb}
            onChange={(e) => setFb(+e.target.value)}
          />
        </div>
        <div className="control">
          <label>
            Learning rate η <b id="etaV">{eta.toFixed(2)}</b>
          </label>
          <input
            id="eta"
            type="range"
            min="0.05"
            max="1"
            step="0.05"
            value={eta}
            onChange={(e) => setEta(+e.target.value)}
          />
        </div>
        <div className="control">
          <label>
            Number of tree contributions <b id="treesV">{trees}</b>
          </label>
          <input
            id="trees"
            type="range"
            min="1"
            max="5"
            value={trees}
            onChange={(e) => setTrees(+e.target.value)}
          />
        </div>
      </div>
      <div className="canvaswrap">
        <canvas ref={canvasRef} id="boostCanvas" width="650" height="270" />
      </div>
      <div className="result">
        <small>Illustrative ensemble score</small>
        <strong id="boostScore">{score.toFixed(3)}</strong>
        <span className="muted">
          Base score plus learning-rate-scaled tree contributions. Not an actual
          XGBoost model prediction.
        </span>
      </div>
    </div>
  );
}
