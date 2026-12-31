import { useEffect, useRef, useState } from 'react';
import { drawAxes } from '../../utils/canvas';

const PTS = [
  [1, 8],
  [2, 7],
  [3, 9],
  [4, 6],
  [2, 5],
  [7, 2],
  [8, 3],
  [9, 1],
  [6, 4],
  [8, 5],
];

export default function SvmDemo() {
  const canvasRef = useRef(null);
  const dragRef = useRef(false);
  const [qx, setQx] = useState(7);
  const [qy, setQy] = useState(7);
  const [bias, setBias] = useState(0);
  const [margin, setMargin] = useState(1);

  const lineY = (x) => 0.7 * x + 1.2 + bias * 0.5;
  const pred = qy > lineY(qx) ? 'Class A' : 'Class B';

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = drawAxes(c, ['Feature 1', 'Feature 2']);
    const mx = (x) => 45 + (x * (c.width - 75)) / 10;
    const my = (y) => c.height - 35 - (y * (c.height - 75)) / 10;
    ctx.strokeStyle = '#3568d4';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(mx(0), my(lineY(0)));
    ctx.lineTo(mx(10), my(lineY(10)));
    ctx.stroke();
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = '#9bb6e8';
    ctx.beginPath();
    ctx.moveTo(mx(0), my(lineY(0) + margin));
    ctx.lineTo(mx(10), my(lineY(10) + margin));
    ctx.moveTo(mx(0), my(lineY(0) - margin));
    ctx.lineTo(mx(10), my(lineY(10) - margin));
    ctx.stroke();
    ctx.setLineDash([]);
    PTS.forEach((p) => {
      ctx.fillStyle = p[1] > lineY(p[0]) ? '#e58a25' : '#18a477';
      ctx.beginPath();
      ctx.arc(mx(p[0]), my(p[1]), 6, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.fillStyle = '#7955c7';
    ctx.beginPath();
    ctx.arc(mx(qx), my(qy), 9, 0, Math.PI * 2);
    ctx.fill();
  });

  function updateFromPointer(ev) {
    const c = canvasRef.current;
    const r = c.getBoundingClientRect();
    const px = ((ev.clientX - r.left) * c.width) / r.width;
    const py = ((ev.clientY - r.top) * c.height) / r.height;
    setQx(Math.max(0, Math.min(10, ((px - 45) / (c.width - 75)) * 10)));
    setQy(Math.max(0, Math.min(10, ((c.height - 35 - py) / (c.height - 75)) * 10)));
  }

  return (
    <div className="panel">
      <h2>SVM margin explorer</h2>
      <p>
        Drag the purple query point or adjust the boundary bias. The line and
        margin bands show a simplified linear SVM concept.
      </p>
      <div className="canvaswrap">
        <canvas
          ref={canvasRef}
          id="svmCanvas"
          width="650"
          height="350"
          style={{ touchAction: 'none' }}
          onPointerDown={(e) => {
            dragRef.current = true;
            canvasRef.current.setPointerCapture(e.pointerId);
            updateFromPointer(e);
          }}
          onPointerMove={(e) => {
            if (dragRef.current) updateFromPointer(e);
          }}
          onPointerUp={() => {
            dragRef.current = false;
          }}
        />
      </div>
      <div className="controlgrid">
        <div className="control">
          <label>
            Boundary bias b <b id="biasV">{bias.toFixed(1)}</b>
          </label>
          <input
            id="bias"
            type="range"
            min="-4"
            max="4"
            step="0.1"
            value={bias}
            onChange={(e) => setBias(+e.target.value)}
          />
        </div>
        <div className="control">
          <label>
            Margin width <b id="marginV">{margin.toFixed(1)}</b>
          </label>
          <input
            id="margin"
            type="range"
            min="0.3"
            max="2.5"
            step="0.1"
            value={margin}
            onChange={(e) => setMargin(+e.target.value)}
          />
        </div>
      </div>
      <div className="result">
        <small>Query classification</small>
        <strong id="svmPred">{pred}</strong>
        <span className="muted" id="svmReason">
          {`Query (${qx.toFixed(1)}, ${qy.toFixed(1)}) is ${pred === 'Class A' ? 'above' : 'below'} the illustrative boundary.`}
        </span>
      </div>
    </div>
  );
}
