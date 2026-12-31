import { useEffect, useRef, useState } from 'react';
import { BASE_PTS } from '../../data/experiments';
import { drawAxes } from '../../utils/canvas';

export default function KMeansDemo() {
  const canvasRef = useRef(null);
  const [k, setK] = useState(3);
  const [iters, setIters] = useState(5);
  const [clusters, setClusters] = useState([]);
  const [centroids, setCentroids] = useState([]);
  const [status, setStatus] = useState('Ready to cluster');
  const [detail, setDetail] = useState('Choose K and run the algorithm.');

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = drawAxes(c, ['Feature 1', 'Feature 2']);
    const colors = ['#3568d4', '#e58a25', '#18a477', '#a15cc5', '#d64c58'];
    const mx = (x) => 45 + (x * (c.width - 75)) / 10;
    const my = (y) => c.height - 35 - (y * (c.height - 75)) / 10;
    BASE_PTS.forEach((p, i) => {
      ctx.fillStyle = colors[clusters[i] ?? 0];
      ctx.beginPath();
      ctx.arc(mx(p[0]), my(p[1]), 6, 0, Math.PI * 2);
      ctx.fill();
    });
    centroids.forEach((p, i) => {
      ctx.strokeStyle = colors[i];
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(mx(p[0]), my(p[1]), 12, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(mx(p[0]) - 7, my(p[1]));
      ctx.lineTo(mx(p[0]) + 7, my(p[1]));
      ctx.moveTo(mx(p[0]), my(p[1]) - 7);
      ctx.lineTo(mx(p[0]), my(p[1]) + 7);
      ctx.stroke();
    });
  }, [clusters, centroids]);

  function run() {
    let cent = BASE_PTS.slice(0, k).map((p) => [p[0], p[1]]);
    let cls = [];
    for (let z = 0; z < iters; z++) {
      cls = BASE_PTS.map((p) => {
        let bi = 0;
        let bd = Infinity;
        cent.forEach((q, i) => {
          const d = (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2;
          if (d < bd) {
            bd = d;
            bi = i;
          }
        });
        return bi;
      });
      cent = cent.map((q, i) => {
        const a = BASE_PTS.filter((p, j) => cls[j] === i);
        return a.length
          ? [
              a.reduce((s, p) => s + p[0], 0) / a.length,
              a.reduce((s, p) => s + p[1], 0) / a.length,
            ]
          : q;
      });
    }
    setClusters(cls);
    setCentroids(cent);
    setStatus(`Completed ${iters} iterations`);
    setDetail(`${k} clusters formed from ${BASE_PTS.length} illustrative points.`);
  }

  function reset() {
    setClusters([]);
    setCentroids([]);
    setStatus('Ready to cluster');
    setDetail('Choose K and run the algorithm.');
  }

  return (
    <div className="panel">
      <h2>K-Means clustering playground</h2>
      <p>
        Change K and run the clustering steps. The centroids and point
        assignments update in the plot.
      </p>
      <div className="canvaswrap">
        <canvas ref={canvasRef} id="kmCanvas" width="650" height="360" />
      </div>
      <div className="controlgrid">
        <div className="control">
          <label>
            Number of clusters K <b id="kV">{k}</b>
          </label>
          <input
            id="kRange"
            type="range"
            min="2"
            max="5"
            value={k}
            onChange={(e) => setK(+e.target.value)}
          />
        </div>
        <div className="control">
          <label>
            Iterations <b id="iterV">{iters}</b>
          </label>
          <input
            id="iterRange"
            type="range"
            min="1"
            max="15"
            value={iters}
            onChange={(e) => setIters(+e.target.value)}
          />
        </div>
      </div>
      <div className="actions">
        <button className="primary" id="runKM" onClick={run}>
          Run K-Means
        </button>
        <button className="secondary" id="resetKM" onClick={reset}>
          Reset
        </button>
      </div>
      <div className="result">
        <small>Clustering status</small>
        <strong id="kmStatus">{status}</strong>
        <span className="muted" id="kmDetail">
          {detail}
        </span>
      </div>
    </div>
  );
}
