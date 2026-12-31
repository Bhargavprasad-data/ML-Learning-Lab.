import { useEffect, useMemo, useRef, useState } from 'react';

function buildTemplates() {
  const out = [];
  for (let digit = 0; digit < 10; digit++) {
    const t = document.createElement('canvas');
    t.width = 28;
    t.height = 28;
    const x = t.getContext('2d');
    x.fillStyle = '#000';
    x.fillRect(0, 0, 28, 28);
    x.fillStyle = '#fff';
    x.font = 'bold 25px Arial';
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.fillText(String(digit), 14, 15);
    const d = x.getImageData(0, 0, 28, 28).data;
    const v = [];
    for (let i = 0; i < d.length; i += 4) v.push(d[i] / 255);
    out.push({ digit, v });
  }
  return out;
}

export default function MnistDemo() {
  const canvasRef = useRef(null);
  const drawingRef = useRef(false);
  const lastRef = useRef(null);
  const [model, setModel] = useState('knn');
  const [k, setK] = useState(3);
  const [prediction, setPrediction] = useState('Draw a digit to begin');
  const [reason, setReason] = useState(
    'Select KNN or Decision Tree and click Recognize digit.'
  );
  const [pixelStats, setPixelStats] = useState(
    '28 × 28 input representation · 784 features.'
  );

  const refs = useMemo(() => buildTemplates(), []);

  function clearCanvas(showResetMessage = true) {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, 280, 280);
    if (showResetMessage) {
      setPixelStats('Canvas cleared · 28 × 28 grayscale image representation.');
      setPrediction('Draw a digit to begin');
      setReason('Select a classifier and click Recognize digit.');
    }
  }

  useEffect(() => {
    clearCanvas(true);
  }, []);

  function getPos(ev) {
    const c = canvasRef.current;
    const r = c.getBoundingClientRect();
    return [
      ((ev.clientX - r.left) * 280) / r.width,
      ((ev.clientY - r.top) * 280) / r.height,
    ];
  }

  function stroke(ev) {
    const c = canvasRef.current;
    const ctx = c.getContext('2d');
    const [x, y] = getPos(ev);
    ctx.strokeStyle = '#fff';
    ctx.fillStyle = '#fff';
    ctx.lineWidth = 19;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (lastRef.current) {
      ctx.beginPath();
      ctx.moveTo(lastRef.current[0], lastRef.current[1]);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(x, y, 9, 0, Math.PI * 2);
      ctx.fill();
    }
    lastRef.current = [x, y];
  }

  function loadSample() {
    clearCanvas(false);
    const ctx = canvasRef.current.getContext('2d');
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 20;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(90, 70);
    ctx.lineTo(190, 70);
    ctx.lineTo(190, 135);
    ctx.lineTo(100, 135);
    ctx.lineTo(100, 215);
    ctx.lineTo(190, 215);
    ctx.stroke();
    setPixelStats('Sample digit-like pattern loaded. Click Recognize digit.');
  }

  function vectorFromCanvas() {
    const small = document.createElement('canvas');
    small.width = 28;
    small.height = 28;
    const sc = small.getContext('2d');
    sc.drawImage(canvasRef.current, 0, 0, 28, 28);
    const d = sc.getImageData(0, 0, 28, 28).data;
    const v = [];
    for (let i = 0; i < d.length; i += 4) v.push(d[i] / 255);
    return v;
  }

  function recognize() {
    const v = vectorFromCanvas();
    const energy = v.reduce((a, b) => a + b, 0);
    if (energy < 3) {
      setPrediction('Draw a digit first');
      setReason('The canvas is almost empty.');
      return;
    }
    if (model === 'knn') {
      const rank = refs
        .map((r) => ({
          digit: r.digit,
          d: Math.sqrt(r.v.reduce((a, z, i) => a + (z - v[i]) ** 2, 0)),
        }))
        .sort((a, b) => a.d - b.d)
        .slice(0, k);
      const votes = {};
      rank.forEach((r) => {
        votes[r.digit] = (votes[r.digit] || 0) + 1;
      });
      const pred = +Object.keys(votes).sort(
        (a, b) =>
          votes[b] - votes[a] ||
          rank.find((r) => r.digit == a).d - rank.find((r) => r.digit == b).d
      )[0];
      setPrediction('Predicted digit: ' + pred);
      setReason(
        `KNN (K=${k}) compared 784 pixel values with 10 generated templates. Nearest template distances: ` +
          rank.map((r) => `${r.digit}: ${r.d.toFixed(1)}`).join(' · ')
      );
    } else {
      const rows = [];
      for (let y = 0; y < 28; y++) {
        let sum = 0;
        for (let x = 0; x < 28; x++) sum += v[y * 28 + x];
        rows.push(sum / 28);
      }
      const top = rows.slice(0, 9).reduce((a, b) => a + b, 0) / 9;
      const mid = rows.slice(9, 19).reduce((a, b) => a + b, 0) / 10;
      const bot = rows.slice(19).reduce((a, b) => a + b, 0) / 9;
      let left = 0;
      let right = 0;
      for (let y = 0; y < 28; y++) {
        for (let x = 0; x < 28; x++) {
          if (x < 14) left += v[y * 28 + x];
          else right += v[y * 28 + x];
        }
      }
      let pred;
      if (top > 0.28 && mid > 0.28 && bot > 0.28) pred = 8;
      else if (top > 0.25 && mid < 0.13 && bot > 0.25) pred = 0;
      else if (left > right * 1.2) pred = 5;
      else if (right > left * 1.2) pred = 3;
      else if (top > 0.25 && bot < 0.12) pred = 7;
      else if (mid > 0.25 && top < 0.12) pred = 1;
      else pred = 4;
      setPrediction('Illustrative tree output: ' + pred);
      setReason(
        `Decision path: top-band density=${top.toFixed(2)} → middle=${mid.toFixed(2)} → bottom=${bot.toFixed(2)} → left/right pixel evidence. These are hand-authored teaching rules, not a fitted MNIST tree.`
      );
    }
    setPixelStats('Input converted to 784 normalized grayscale pixel features.');
  }

  return (
    <div className="panel">
      <h2>Draw a digit: KNN and Decision Tree playground</h2>
      <p>
        Draw a digit from 0–9 using your mouse, touch or trackpad. The canvas is
        converted into a 28 × 28 grayscale image (784 pixel features).
      </p>
      <div
        style={{
          display: 'flex',
          gap: 14,
          alignItems: 'start',
          flexWrap: 'wrap',
        }}
      >
        <canvas
          ref={canvasRef}
          id="digitCanvas"
          width="280"
          height="280"
          style={{
            width: 'min(100%, 280px)',
            border: '1px solid #dce4ef',
            borderRadius: 8,
            touchAction: 'none',
            background: '#000',
          }}
          onPointerDown={(e) => {
            drawingRef.current = true;
            lastRef.current = null;
            canvasRef.current.setPointerCapture(e.pointerId);
            stroke(e);
          }}
          onPointerMove={(e) => {
            if (drawingRef.current) stroke(e);
          }}
          onPointerUp={() => {
            drawingRef.current = false;
            lastRef.current = null;
          }}
          onPointerCancel={() => {
            drawingRef.current = false;
            lastRef.current = null;
          }}
        />
        <div style={{ flex: 1, minWidth: 190 }}>
          <div className="control">
            <label>Classifier</label>
            <select
              id="digitModel"
              value={model}
              onChange={(e) => setModel(e.target.value)}
            >
              <option value="knn">K-Nearest Neighbours (KNN)</option>
              <option value="tree">Decision Tree (illustrative rules)</option>
            </select>
          </div>
          <div className="control" style={{ marginTop: 8 }}>
            <label>
              K neighbours <b id="digitKVal">{k}</b>
            </label>
            <input
              id="digitK"
              type="range"
              min="1"
              max="5"
              value={k}
              onChange={(e) => setK(+e.target.value)}
            />
          </div>
          <div className="actions">
            <button className="primary" id="recognizeDigit" onClick={recognize}>
              Recognize digit
            </button>
            <button
              className="secondary"
              id="clearDigit"
              onClick={() => clearCanvas(true)}
            >
              Clear
            </button>
            <button className="secondary" id="sampleDigit" onClick={loadSample}>
              Load sample
            </button>
          </div>
          <div className="result">
            <small>Illustrative classifier output</small>
            <strong id="digitPrediction">{prediction}</strong>
            <span className="muted" id="digitReason">
              {reason}
            </span>
          </div>
          <p className="muted" id="pixelStats">
            {pixelStats}
          </p>
        </div>
      </div>
      <div className="formula">
        KNN: d(x,xᵢ) = √Σⱼ(xⱼ − xᵢⱼ)²; predict the majority label among the K
        nearest examples.
      </div>
      <div className="callout">
        KNN uses distance and neighbour voting. A Decision Tree uses feature
        tests at decision nodes and predicts at a leaf. This browser activity
        uses generated teaching templates / illustrative rules, not a trained
        full MNIST model. For research-grade results, train and evaluate both
        classifiers on the official MNIST training and test sets.
      </div>
    </div>
  );
}
