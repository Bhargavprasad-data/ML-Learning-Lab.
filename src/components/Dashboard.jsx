export default function Dashboard({
  active,
  experiments,
  done,
  search,
  onSearchChange,
  onOpenExp,
}) {
  const total = experiments.length;
  const doneCount = done.length;
  const remainCount = total - doneCount;
  const pct = Math.round((doneCount / total) * 100);
  const filtered = experiments.filter((e) =>
    (e.title + ' ' + e.alg).toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className={`view${active ? ' active' : ''}`} id="dashboard">
      <div className="hero">
        <div>
          <div className="eyebrow">
            INTERACTIVE UNDERGRADUATE LEARNING ENVIRONMENT
          </div>
          <h1>Machine Learning Laboratory</h1>
          <p>
            Move beyond reading algorithms. Change parameters, manipulate data
            points, inspect mathematical calculations and discover how machine
            learning models behave.
          </p>
        </div>
        <div className="heroicon">✦</div>
      </div>
      <div className="stats">
        <div className="stat">
          <small>Experiments</small>
          <strong>{total}</strong>
        </div>
        <div className="stat">
          <small>Completed</small>
          <strong id="doneCount">{doneCount}</strong>
        </div>
        <div className="stat">
          <small>Remaining</small>
          <strong id="remainCount">{remainCount}</strong>
        </div>
        <div className="stat">
          <small>Learning progress</small>
          <strong id="percent">{pct}%</strong>
        </div>
      </div>
      <div className="progress">
        <span id="progressBar" style={{ width: `${(doneCount / total) * 100}%` }} />
      </div>
      <div className="sectionhead">
        <div>
          <h2>Explore the experiments</h2>
          <p>Choose an experiment to open its interactive learning workspace.</p>
        </div>
        <input
          className="search"
          id="search"
          placeholder="Search experiments..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      <div className="cards" id="cards">
        {filtered.map((e) => {
          const idx = e.id - 1;
          const completed = done.includes(idx);
          return (
            <div
              key={e.id}
              className="card"
              data-card={idx}
              onClick={() => onOpenExp(idx)}
            >
              <div className="cardtop">
                <span className="expno">
                  EXPERIMENT {String(e.id).padStart(2, '0')}
                </span>
                <span className="symbol">{e.icon}</span>
              </div>
              <h3>{e.title}</h3>
              <p>{e.short}</p>
              <div className="cardfoot">
                <span>{e.alg}</span>
                <b style={{ color: completed ? 'var(--green)' : 'var(--blue)' }}>
                  {completed ? '✓ Completed' : 'Explore →'}
                </b>
              </div>
            </div>
          );
        })}
      </div>
      <div className="panel" style={{ marginTop: 16 }}>
        <h3>How to use this learning portal</h3>
        <p>
          Each experiment contains an interactive playground, algorithm
          explanation, mathematical formulas, worked learning notes, external
          resources and a short knowledge check. The built-in playgrounds use
          transparent illustrative datasets or simplified teaching models; they
          are not a substitute for training on the full prescribed datasets.
        </p>
      </div>
    </section>
  );
}
