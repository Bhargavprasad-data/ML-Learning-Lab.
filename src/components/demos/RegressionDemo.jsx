import { useEffect, useRef, useState } from 'react';
import { drawAxes } from '../../utils/canvas';

export default function RegressionDemo() {
  const canvasRef = useRef(null);
  const [slope, setSlope] = useState(4);
  const [inter, setInter] = useState(10);
  const [houseX, setHouseX] = useState(6);
  const [noise, setNoise] = useState(2);

  const pred = inter + slope * houseX;

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = drawAxes(c, ['Feature value', 'Price (illustrative)']);
    const mapx = (x) => 45 + (x * (c.width - 75)) / 10;
    const mapy = (y) => c.height - 35 - ((y + 10) * (c.height - 75)) / 100;
    ctx.strokeStyle = '#3568d4';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(mapx(0), mapy(inter));
    ctx.lineTo(mapx(10), mapy(inter + slope * 10));
    ctx.stroke();
    for (let i = 0; i < 10; i++) {
      const x = i + 0.4;
      const y = inter + slope * x + Math.sin(i * 8) * noise * 0.45;
      ctx.fillStyle = '#e58a25';
      ctx.beginPath();
      ctx.arc(mapx(x), mapy(y), 5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#7955c7';
    ctx.beginPath();
    ctx.arc(mapx(houseX), mapy(pred), 7, 0, Math.PI * 2);
    ctx.fill();
  }, [slope, inter, houseX, noise, pred]);

  return (
    <div className="panel">
      <h2>Interactive regression line</h2>
      <p>
        Adjust slope, intercept and a query input. Observe how the predicted
        value changes.
      </p>
      <div className="canvaswrap">
        <canvas ref={canvasRef} id="regCanvas" width="650" height="360" />
      </div>
      <div className="controlgrid">
        <div className="control">
          <label>
            Slope (b₁) <b id="slopeV">{slope.toFixed(1)}</b>
          </label>
          <input
            id="slope"
            type="range"
            min="0.5"
            max="8"
            step="0.1"
            value={slope}
            onChange={(e) => setSlope(+e.target.value)}
          />
        </div>
        <div className="control">
          <label>
            Intercept (b₀) <b id="interV">{inter}</b>
          </label>
          <input
            id="inter"
            type="range"
            min="-10"
            max="30"
            step="1"
            value={inter}
            onChange={(e) => setInter(+e.target.value)}
          />
        </div>
        <div className="control">
          <label>
            House feature x <b id="houseXV">{houseX.toFixed(1)}</b>
          </label>
          <input
            id="houseX"
            type="range"
            min="0"
            max="10"
            step="0.1"
            value={houseX}
            onChange={(e) => setHouseX(+e.target.value)}
          />
        </div>
        <div className="control">
          <label>
            Noise level <b id="noiseV">{noise}</b>
          </label>
          <input
            id="noise"
            type="range"
            min="0"
            max="12"
            step="1"
            value={noise}
            onChange={(e) => setNoise(+e.target.value)}
          />
        </div>
      </div>
      <div className="result">
        <small>Predicted target</small>
        <strong id="housePred">{pred.toFixed(1)} units</strong>
        <span className="muted">ŷ = b₀ + b₁x</span>
      </div>
    </div>
  );
}
