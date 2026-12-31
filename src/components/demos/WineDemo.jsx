import { useEffect, useRef, useState } from 'react';

const XS = [0.5, 1.2, 1.9, 2.6, 3.3, 4, 4.7, 5.4, 6.1, 6.8, 7.5, 8.2, 8.9, 9.6];
const OFFSETS = [
  0.12, -0.18, 0.08, 0.22, -0.1, 0.15, -0.2, 0.1, -0.05, 0.18, -0.12, 0.07,
  -0.16, 0.11,
];
const BASE = XS.map((x, i) => 4.2 + 0.32 * x + 0.055 * (x - 5) * (x - 5) + OFFSETS[i]);
const NAMES = {
  linear: 'Linear Regression',
  tree: 'Decision Tree Regressor',
  forest: 'Random Forest Regressor',
  boost: 'Gradient Boosting Regressor',
};
const NOTES = {
  linear:
    'Linear regression fits one straight-line trend; it may underfit nonlinear relationships.',
  tree:
    'A decision tree makes piecewise-constant predictions. Greater complexity can fit training patterns closely and overfit.',
  forest:
    'A random forest averages multiple trees, often reducing the variance of a single decision tree.',
  boost:
    'Gradient boosting adds trees sequentially to correct residual patterns. Tune complexity to balance bias and variance.',
};

function mean(a) {
  return a.reduce((s, v) => s + v, 0) / a.length;
}

function predict(model, x, complex, ys) {
  if (model === 'linear') {
    const xm = mean(XS.slice(0, 10));
    const ym = mean(ys.slice(0, 10));
    let num = 0;
    let den = 0;
    for (let i = 0; i < 10; i++) {
      num += (XS[i] - xm) * (ys[i] - ym);
      den += (XS[i] - xm) ** 2;
    }
    const b = num / (den || 1);
    return ym + b * (x - xm);
  }
  const bins =
    model === 'tree'
      ? complex
      : model === 'forest'
        ? Math.max(2, Math.round(complex * 0.65) + 2)
        : Math.max(2, Math.round(complex * 0.8) + 2);
  const vals = [];
  for (let b = 0; b < bins; b++) {
    const lo = (b * 10) / bins;
    const hi = ((b + 1) * 10) / bins;
    const arr = ys
      .slice(0, 10)
      .filter((_, i) => XS[i] >= lo && (XS[i] < hi || (b === bins - 1 && XS[i] <= hi)));
    vals.push(arr.length ? mean(arr) : mean(ys.slice(0, 10)));
  }
  const idx = Math.min(bins - 1, Math.floor((x / 10) * bins));
  if (model === 'forest') {
    let acc = 0;
    const n = 5;
    for (let j = 0; j < n; j++) {
      const shift = (j - 2) * 0.12;
      const ii = Math.max(0, Math.min(bins - 1, Math.floor(((x + shift) / 10) * bins)));
      acc += vals[ii];
    }
    return acc / n;
  }
  if (model === 'boost') {
    const baseMean = mean(ys.slice(0, 10));
    const local = vals[idx];
    return baseMean + (local - baseMean) * Math.min(1, 0.35 + complex * 0.08);
  }
  return vals[idx];
}

export default function WineDemo() {
  const canvasRef = useRef(null);
  const [model, setModel] = useState('linear');
  const [complex, setComplex] = useState(4);
  const [noise, setNoise] = useState(2);

  const ys = BASE.map((v, i) => v + noise * 0.035 * ((i % 2 ? 1 : -1) * ((i % 4) + 1)));
  const pred = [];
  const actual = [];
  for (let i = 10; i < 14; i++) {
    pred.push(predict(model, XS[i], complex, ys));
    actual.push(ys[i]);
  }
  const mae = mean(pred.map((v, i) => Math.abs(v - actual[i])));
  const rmse = Math.sqrt(mean(pred.map((v, i) => (v - actual[i]) ** 2)));
  const ym = mean(actual);
  const ssr = pred.reduce((a, v, i) => a + (actual[i] - v) ** 2, 0);
  const sst = actual.reduce((a, v) => a + (v - ym) ** 2, 0);
  const r2 = 1 - ssr / (sst || 1);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.fillStyle = '#fbfdff';
    ctx.fillRect(0, 0, c.width, c.height);
    const mx = (x) => 48 + (x * (c.width - 75)) / 10;
    const my = (y) => c.height - 40 - ((y - 3.5) * (c.height - 85)) / 3.5;
    ctx.strokeStyle = '#e6edf5';
    ctx.fillStyle = '#65738a';
    ctx.font = '11px Arial';
    for (let j = 0; j < 5; j++) {
      const y = 4 + j * 0.7;
      const py = my(y);
      ctx.beginPath();
      ctx.moveTo(42, py);
      ctx.lineTo(c.width - 20, py);
      ctx.stroke();
      ctx.fillText(y.toFixed(1), 8, py + 4);
    }
    ctx.strokeStyle = '#9aa8bb';
    ctx.beginPath();
    ctx.moveTo(42, c.height - 40);
    ctx.lineTo(c.width - 20, c.height - 40);
    ctx.stroke();
    ctx.fillText('Input feature (illustrative)', c.width / 2 - 55, c.height - 10);
    ctx.fillText('Quality score', 45, 15);
    for (let i = 0; i < 10; i++) {
      ctx.fillStyle = '#3568d4';
      ctx.beginPath();
      ctx.arc(mx(XS[i]), my(ys[i]), 5, 0, Math.PI * 2);
      ctx.fill();
    }
    for (let i = 10; i < 14; i++) {
      ctx.fillStyle = '#e58a25';
      ctx.beginPath();
      ctx.arc(mx(XS[i]), my(ys[i]), 5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle =
      model === 'linear'
        ? '#16845b'
        : model === 'tree'
          ? '#7955c7'
          : model === 'forest'
            ? '#d17a20'
            : '#d64c58';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let j = 0; j <= 100; j++) {
      const x = j / 10;
      const y = predict(model, x, complex, ys);
      const px = mx(x);
      const py = my(y);
      if (j === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.fillStyle = '#3568d4';
    ctx.fillText('● Train', c.width - 180, 20);
    ctx.fillStyle = '#e58a25';
    ctx.fillText('● Test', c.width - 120, 20);
    ctx.fillStyle = ctx.strokeStyle;
    ctx.fillText('— ' + NAMES[model], c.width - 180, 38);
  });

  return (
    <>
      <div className="panel">
        <h2>Wine quality regression: compare four models</h2>
        <p>
          The target is a numeric quality score. Select a regressor and adjust
          complexity / noise to explore model behaviour. The built-in points are
          synthetic teaching data, not measurements from UCI.
        </p>
        <div className="controlgrid">
          <div className="control">
            <label>Regression model</label>
            <select
              id="wineModel"
              value={model}
              onChange={(e) => setModel(e.target.value)}
            >
              <option value="linear">Linear Regression</option>
              <option value="tree">Decision Tree Regressor</option>
              <option value="forest">Random Forest Regressor</option>
              <option value="boost">Gradient Boosting Regressor</option>
            </select>
          </div>
          <div className="control">
            <label>
              Model complexity <b id="complexV">{complex}</b>
            </label>
            <input
              id="complex"
              type="range"
              min="1"
              max="8"
              value={complex}
              onChange={(e) => setComplex(+e.target.value)}
            />
          </div>
          <div className="control">
            <label>
              Data noise <b id="noiseWineV">{noise}</b>
            </label>
            <input
              id="noiseWine"
              type="range"
              min="0"
              max="6"
              value={noise}
              onChange={(e) => setNoise(+e.target.value)}
            />
          </div>
        </div>
        <div className="canvaswrap">
          <canvas ref={canvasRef} id="wineCanvas" width="650" height="330" />
        </div>
        <div className="metrics">
          <div className="metric">
            <small>Illustrative test MAE</small>
            <b id="wineMAE">{mae.toFixed(3)}</b>
          </div>
          <div className="metric">
            <small>Illustrative test RMSE</small>
            <b id="wineRMSE">{rmse.toFixed(3)}</b>
          </div>
          <div className="metric">
            <small>Illustrative test R²</small>
            <b id="wineR2">{r2.toFixed(3)}</b>
          </div>
          <div className="metric">
            <small>Selected model</small>
            <b id="wineSelected">{NAMES[model]}</b>
          </div>
        </div>
        <div className="callout" style={{ marginTop: 10 }} id="wineNote">
          {NOTES[model]}
        </div>
      </div>
      <div className="panel">
        <h2>Regression model comparison guide</h2>
        <ul>
          <li>
            <b>Linear Regression:</b> fits a linear relationship between input
            features and quality.
          </li>
          <li>
            <b>Decision Tree Regressor:</b> splits feature space into regions
            and predicts a value in each leaf.
          </li>
          <li>
            <b>Random Forest Regressor:</b> averages predictions from many
            decision trees.
          </li>
          <li>
            <b>Gradient Boosting Regressor:</b> adds trees sequentially to
            improve the residual errors.
          </li>
        </ul>
        <div className="formula">
          MAE = (1/n)Σ|yᵢ − ŷᵢ| &nbsp; · &nbsp; RMSE = √[(1/n)Σ(yᵢ − ŷᵢ)²]
          &nbsp; · &nbsp; R² = 1 − SSres/SStot
        </div>
      </div>
    </>
  );
}
