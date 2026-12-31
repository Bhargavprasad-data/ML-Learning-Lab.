export default function Sidebar({
  experiments,
  view,
  current,
  sideOpen,
  onHome,
  onSelectExp,
  onProgress,
}) {
  return (
    <aside className={`side${sideOpen ? ' open' : ''}`} id="side">
      <div className="brand">
        <div className="logo">🧠</div>
        <div>
          <b>R24 ML Learning Lab</b>
          <small>Explore · Experiment · Understand</small>
        </div>
      </div>
      <div className="nav">
        <div className="navlabel">WORKSPACE</div>
        <button
          className={view === 'dashboard' ? 'active' : ''}
          id="homeNav"
          onClick={onHome}
        >
          ▦ &nbsp; Learning dashboard
        </button>
        <div className="navlabel">INTERACTIVE EXPERIMENTS</div>
        <div id="navItems">
          {experiments.map((e, i) => (
            <button
              key={e.id}
              data-nav={i}
              className={i === current && view === 'experiment' ? 'active' : ''}
              onClick={() => onSelectExp(i)}
            >
              <span className="num">{String(i + 1).padStart(2, '0')}</span>
              {e.title}
            </button>
          ))}
        </div>
        <div className="navlabel">LEARNING TRACK</div>
        <button
          className={view === 'progressView' ? 'active' : ''}
          id="progressNav"
          onClick={onProgress}
        >
          ◷ &nbsp; My learning progress
        </button>
      </div>
      <div className="sidefoot">
        ✦ <b>Learn by doing</b>
        <br />
        Change a value, observe the graph, explain why the output changed, and
        connect the result to the algorithm.
      </div>
      <div className="sidefoot" style={{ marginTop: 10 }}>
        <b>© Learning content</b>
        <br />
        Dr. N. Sushma Rani
        <br />
        Dist. Assistant Professor
        <br />
        Data Engineering Department
        <br />
        MVGRCE(A)
        <br />
        <br />
        <b>Wipro Talent Next Certified Faculty</b>
        <br />
        AWS Academy Educator
        <br />
        <br />
        <a
          style={{ color: '#b9cbff' }}
          href="https://www.linkedin.com/in/dr-n-sushma-rani-203262288/"
          target="_blank"
          rel="noopener"
        >
          LinkedIn ↗
        </a>
        <br />
        <a
          style={{ color: '#b9cbff' }}
          href="https://orcid.org/0009-0005-2325-7778"
          target="_blank"
          rel="noopener"
        >
          ORCID: 0009-0005-2325-7778 ↗
        </a>
      </div>
    </aside>
  );
}
