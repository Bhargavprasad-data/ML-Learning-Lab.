export default function ProgressView({ active, experiments, done }) {
  const total = experiments.length;
  const pct = Math.round((done.length / total) * 100);

  return (
    <section className={`view${active ? ' active' : ''}`} id="progressView">
      <div className="panel">
        <h2>My learning progress</h2>
        <p>Completion is stored in this browser on this device.</p>
        <div className="metrics">
          <div className="metric">
            <small>Completed experiments</small>
            <b id="pDone">
              {done.length} / {total}
            </b>
          </div>
          <div className="metric">
            <small>Overall progress</small>
            <b id="pPercent">{pct}%</b>
          </div>
        </div>
        <div className="progress" style={{ margin: '15px 0' }}>
          <span id="pBar" style={{ width: `${(done.length / total) * 100}%` }} />
        </div>
        <div id="progressList">
          {experiments.map((e, i) => {
            const completed = done.includes(i);
            return (
              <div
                key={e.id}
                style={{
                  padding: '10px 0',
                  borderBottom: '1px solid #edf1f6',
                  fontSize: 11,
                }}
              >
                <b>
                  {String(i + 1).padStart(2, '0')} · {e.title}
                </b>
                <span
                  style={{
                    float: 'right',
                    color: completed ? 'var(--green)' : 'var(--muted)',
                  }}
                >
                  {completed ? '✓ Completed' : 'Pending'}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
