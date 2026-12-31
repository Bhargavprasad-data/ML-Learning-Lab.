import { useRef, useState } from 'react';
import { OBSTACLES } from '../../data/experiments';

const DIRS = [
  [0, -1],
  [1, 0],
  [0, 1],
  [-1, 0],
];
const GOAL = 35;

export default function QLearningDemo() {
  const qRef = useRef(Array.from({ length: 36 }, () => [0, 0, 0, 0]));
  const [alpha, setAlpha] = useState(0.5);
  const [gamma, setGamma] = useState(0.9);
  const [episodes, setEpisodes] = useState(250);
  const [path, setPath] = useState([]);
  const [status, setStatus] = useState('Not trained yet');
  const [detail, setDetail] = useState(
    'Start is top-left; goal is bottom-right. Dark cells are obstacles.'
  );

  function train() {
    const q = qRef.current;
    for (let ep = 0; ep < episodes; ep++) {
      let s = 0;
      let steps = 0;
      while (s !== GOAL && steps < 120) {
        const a =
          Math.random() < 0.2
            ? Math.floor(Math.random() * 4)
            : q[s].indexOf(Math.max(...q[s]));
        const x = s % 6;
        const y = Math.floor(s / 6);
        const nx = x + DIRS[a][0];
        const ny = y + DIRS[a][1];
        const ns =
          nx < 0 || nx > 5 || ny < 0 || ny > 5 || OBSTACLES.includes(ny * 6 + nx)
            ? s
            : ny * 6 + nx;
        const r = ns === GOAL ? 10 : ns === s ? -2 : -0.1;
        const maxq = Math.max(...q[ns]);
        q[s][a] += alpha * (r + gamma * maxq - q[s][a]);
        s = ns;
        steps++;
      }
    }
    let s = 0;
    const learned = [0];
    for (let i = 0; i < 30 && s !== GOAL; i++) {
      const a = q[s].indexOf(Math.max(...q[s]));
      const x = s % 6;
      const y = Math.floor(s / 6);
      const nx = x + DIRS[a][0];
      const ny = y + DIRS[a][1];
      const ns =
        nx < 0 || nx > 5 || ny < 0 || ny > 5 || OBSTACLES.includes(ny * 6 + nx)
          ? s
          : ny * 6 + nx;
      if (ns === s) break;
      s = ns;
      learned.push(s);
    }
    setPath(learned);
    setStatus(s === GOAL ? 'Goal reached!' : 'Training complete');
    setDetail(`Learned route: ${learned.join(' → ')} · ${episodes} episodes`);
  }

  function reset() {
    qRef.current = Array.from({ length: 36 }, () => [0, 0, 0, 0]);
    setPath([]);
    setStatus('Not trained yet');
    setDetail('Start is top-left; goal is bottom-right. Dark cells are obstacles.');
  }

  return (
    <div className="panel">
      <h2>Q-Learning grid world</h2>
      <p>
        Train an agent to reach the green goal while avoiding blocked cells.
        Watch the learned route.
      </p>
      <div
        id="qGrid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(6, minmax(35px, 1fr))',
          gap: 5,
          maxWidth: 470,
          margin: '12px auto',
        }}
      >
        {Array.from({ length: 36 }, (_, i) => {
          const isObs = OBSTACLES.includes(i);
          const isGoal = i === GOAL;
          const isStart = i === 0;
          return (
            <div
              key={i}
              style={{
                aspectRatio: '1',
                borderRadius: 7,
                display: 'grid',
                placeItems: 'center',
                fontSize: 16,
                border: '1px solid #dce4ef',
                background: isObs
                  ? '#24314c'
                  : isGoal
                    ? '#d9f4e8'
                    : isStart
                      ? '#e9edff'
                      : '#f8fafc',
                color: isObs ? '#fff' : '#243247',
              }}
            >
              {isObs ? '■' : isGoal ? '🏁' : isStart ? '🤖' : path.includes(i) ? '·' : ''}
            </div>
          );
        })}
      </div>
      <div className="controlgrid">
        <div className="control">
          <label>
            Learning rate α <b id="alphaV">{alpha}</b>
          </label>
          <input
            id="alpha"
            type="range"
            min="0.1"
            max="1"
            step="0.1"
            value={alpha}
            onChange={(e) => setAlpha(+e.target.value)}
          />
        </div>
        <div className="control">
          <label>
            Discount factor γ <b id="gammaV">{gamma}</b>
          </label>
          <input
            id="gamma"
            type="range"
            min="0.1"
            max="0.99"
            step="0.01"
            value={gamma}
            onChange={(e) => setGamma(+e.target.value)}
          />
        </div>
        <div className="control">
          <label>
            Training episodes <b id="episodesV">{episodes}</b>
          </label>
          <input
            id="episodes"
            type="range"
            min="50"
            max="1000"
            step="50"
            value={episodes}
            onChange={(e) => setEpisodes(+e.target.value)}
          />
        </div>
      </div>
      <div className="actions">
        <button className="primary" id="trainQ" onClick={train}>
          Train agent
        </button>
        <button className="secondary" id="resetQ" onClick={reset}>
          Reset grid
        </button>
      </div>
      <div className="result">
        <small>Learning result</small>
        <strong id="qStatus">{status}</strong>
        <span className="muted" id="qDetail">
          {detail}
        </span>
      </div>
    </div>
  );
}
