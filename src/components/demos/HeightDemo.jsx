import { useEffect, useRef, useState } from 'react';
import { drawAxes } from '../../utils/canvas';

export default function HeightDemo() {
  const canvasRef = useRef(null);
  const [height, setHeight] = useState(170);

  const weight = Math.max(42, 0.72 * height - 55);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = drawAxes(c, ['Height (cm)', 'Weight (kg)']);
    const mx = (x) => 45 + ((x - 145) * (c.width - 75)) / 55;
    const my = (y) => c.height - 35 - ((y - 40) * (c.height - 75)) / 110;
    ctx.strokeStyle = '#3568d4';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(mx(145), my(0.72 * 145 - 55));
    ctx.lineTo(mx(200), my(0.72 * 200 - 55));
    ctx.stroke();
    for (let i = 0; i < 18; i++) {
      const x = 147 + i * 3;
      const y = 0.72 * x - 55 + Math.sin(i * 4) * 8;
      ctx.fillStyle = '#e58a25';
      ctx.beginPath();
      ctx.arc(mx(x), my(y), 4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#7955c7';
    ctx.beginPath();
    ctx.arc(mx(height), my(weight), 7, 0, Math.PI * 2);
    ctx.fill();
  }, [height, weight]);

  return (
    <div className="panel">
      <h2>Height → weight prediction</h2>
      <p>
        Move the height control to estimate weight using an illustrative linear
        relationship.
      </p>
      <div className="canvaswrap">
        <canvas ref={canvasRef} id="heightCanvas" width="650" height="340" />
      </div>
      <div className="control">
        <label>
          Height (cm) <b id="heightV">{height}</b>
        </label>
        <input
          id="height"
          type="range"
          min="145"
          max="200"
          value={height}
          onChange={(e) => setHeight(+e.target.value)}
        />
      </div>
      <div className="result">
        <small>Illustrative predicted weight</small>
        <strong id="weightPred">{weight.toFixed(1)} kg</strong>
        <span className="muted">
          Teaching relationship only; not a health or body-weight recommendation.
        </span>
      </div>
    </div>
  );
}
