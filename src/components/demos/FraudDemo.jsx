import { useEffect, useRef, useState } from 'react';
import { drawAxes } from '../../utils/canvas';

const CENTERS = [
  [2, 2],
  [4, 3],
  [3, 5],
  [6, 6],
  [7, 4],
];

export default function FraudDemo() {
  const canvasRef = useRef(null);
  const [amount, setAmount] = useState(7.5);
  const [freq, setFreq] = useState(8);
  const [threshold, setThreshold] = useState(2);

  const d = Math.min(...CENTERS.map((p) => Math.hypot(amount - p[0], freq - p[1])));
  const label =
    d > threshold
      ? 'Potential anomaly for review — distance exceeds threshold.'
      : 'Within the illustrative pattern threshold.';

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = drawAxes(c, ['Amount feature', 'Frequency feature']);
    const mx = (x) => 45 + (x * (c.width - 75)) / 10;
    const my = (y) => c.height - 35 - (y * (c.height - 75)) / 10;
    CENTERS.forEach((p) => {
      ctx.fillStyle = '#3568d4';
      ctx.beginPath();
      ctx.arc(mx(p[0]), my(p[1]), 7, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.fillStyle = d > threshold ? '#d64c58' : '#18a477';
    ctx.beginPath();
    ctx.arc(mx(amount), my(freq), 9, 0, Math.PI * 2);
    ctx.fill();
  }, [amount, freq, threshold, d]);

  return (
    <div className="panel">
      <h2>Transaction anomaly explorer</h2>
      <p>
        Move the transaction point and change the anomaly threshold. Distances
        are illustrative, not evidence of fraud.
      </p>
      <div className="canvaswrap">
        <canvas ref={canvasRef} id="fraudCanvas" width="650" height="340" />
      </div>
      <div className="controlgrid">
        <div className="control">
          <label>
            Transaction amount (scaled) <b id="amountV">{amount.toFixed(1)}</b>
          </label>
          <input
            id="amount"
            type="range"
            min="0"
            max="10"
            step="0.1"
            value={amount}
            onChange={(e) => setAmount(+e.target.value)}
          />
        </div>
        <div className="control">
          <label>
            Activity frequency <b id="freqV">{freq.toFixed(1)}</b>
          </label>
          <input
            id="freq"
            type="range"
            min="0"
            max="10"
            step="0.1"
            value={freq}
            onChange={(e) => setFreq(+e.target.value)}
          />
        </div>
        <div className="control">
          <label>
            Anomaly threshold <b id="thresholdV">{threshold.toFixed(1)}</b>
          </label>
          <input
            id="threshold"
            type="range"
            min="0.5"
            max="5"
            step="0.1"
            value={threshold}
            onChange={(e) => setThreshold(+e.target.value)}
          />
        </div>
      </div>
      <div className="result">
        <small>Nearest-pattern distance</small>
        <strong id="fraudScore">{d.toFixed(2)}</strong>
        <span className="muted" id="fraudLabel">
          {label}
        </span>
      </div>
    </div>
  );
}
