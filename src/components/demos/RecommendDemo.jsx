import { useState } from 'react';

const PRODUCTS = [
  ['Wireless headphones', [9, 3, 6]],
  ['Drawing tablet', [5, 10, 5]],
  ['Smart watch', [8, 4, 7]],
  ['Desk lamp', [2, 9, 8]],
  ['Laptop stand', [4, 7, 9]],
  ['Bluetooth speaker', [8, 5, 6]],
];

function norm(a) {
  return Math.sqrt(a.reduce((s, x) => s + x * x, 0));
}

export default function RecommendDemo() {
  const [tech, setTech] = useState(8);
  const [design, setDesign] = useState(5);
  const [value, setValue] = useState(7);

  const u = [tech, design, value];
  const sim = (v) =>
    u.reduce((s, x, i) => s + x * v[i], 0) / (norm(u) * norm(v) || 1);
  const sorted = PRODUCTS.map((p) => ({ name: p[0], score: sim(p[1]) })).sort(
    (a, b) => b.score - a.score
  );

  return (
    <div className="panel">
      <h2>Content-based recommendation</h2>
      <p>
        Adjust your preferences. The portal calculates cosine similarity against
        illustrative product profiles.
      </p>
      <div className="controlgrid">
        <div className="control">
          <label>
            Technology interest <b id="techV">{tech}</b>
          </label>
          <input
            id="tech"
            type="range"
            min="0"
            max="10"
            value={tech}
            onChange={(e) => setTech(+e.target.value)}
          />
        </div>
        <div className="control">
          <label>
            Design interest <b id="designV">{design}</b>
          </label>
          <input
            id="design"
            type="range"
            min="0"
            max="10"
            value={design}
            onChange={(e) => setDesign(+e.target.value)}
          />
        </div>
        <div className="control">
          <label>
            Value interest <b id="valueV">{value}</b>
          </label>
          <input
            id="value"
            type="range"
            min="0"
            max="10"
            value={value}
            onChange={(e) => setValue(+e.target.value)}
          />
        </div>
      </div>
      <div id="recommendations">
        {sorted.map((p) => (
          <div
            key={p.name}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: 10,
              padding: 10,
              borderBottom: '1px solid #edf1f6',
              fontSize: 11,
            }}
          >
            <b>{p.name}</b>
            <span style={{ color: 'var(--blue)' }}>
              {(p.score * 100).toFixed(1)}% similarity
            </span>
          </div>
        ))}
      </div>
      <div className="muted">
        Similarity is calculated from three illustrative product attributes, not
        from the UCSD dataset.
      </div>
    </div>
  );
}
