import { useEffect, useState } from 'react';
import { PSEUDOCODE } from '../data/experiments';
import RegressionDemo from './demos/RegressionDemo';
import HeightDemo from './demos/HeightDemo';
import MnistDemo from './demos/MnistDemo';
import KMeansDemo from './demos/KMeansDemo';
import BoostDemo from './demos/BoostDemo';
import WineDemo from './demos/WineDemo';
import SpamDemo from './demos/SpamDemo';
import FraudDemo from './demos/FraudDemo';
import SvmDemo from './demos/SvmDemo';
import QLearningDemo from './demos/QLearningDemo';
import RecommendDemo from './demos/RecommendDemo';
import SentimentDemo from './demos/SentimentDemo';

const DEMO_MAP = {
  1: RegressionDemo,
  2: HeightDemo,
  3: MnistDemo,
  4: KMeansDemo,
  5: BoostDemo,
  6: WineDemo,
  7: SpamDemo,
  8: FraudDemo,
  9: SvmDemo,
  10: QLearningDemo,
  11: RecommendDemo,
  12: SentimentDemo,
};

function PlayTab({ experiment }) {
  const Demo = DEMO_MAP[experiment.id];
  return (
    <div className="cols">
      <div>
        {Demo && <Demo />}
        <div className="panel">
          <h3>What to observe</h3>
          <p>
            Change one control at a time. Note the output before and after the
            change. Explain the effect using the algorithm’s mathematical idea
            rather than treating the output as a black box.
          </p>
        </div>
      </div>
      <div>
        <div className="panel">
          <h3>Experiment brief</h3>
          <p>{experiment.goal}</p>
          <div className="formula">{experiment.formula}</div>
          <p className="muted">
            <b>Dataset:</b> {experiment.dataset}
          </p>
          <a
            className="datasetlink"
            href={experiment.url}
            target="_blank"
            rel="noopener"
          >
            Open dataset / reference ↗
          </a>
        </div>
        <div className="callout">
          <b>Learning mode:</b> This playground uses an illustrative,
          browser-based simulation. It does not report results from the full
          external dataset unless you separately train a model using a connected
          Python backend.
        </div>
        {experiment.id === 5 && (
          <div className="warning" style={{ marginTop: 12 }}>
            Educational demonstration only. This is not a medical test or
            diagnostic tool.
          </div>
        )}
        {experiment.id === 8 && (
          <div className="warning" style={{ marginTop: 12 }}>
            An anomaly is not proof of fraud. Human review and validated
            evidence are required.
          </div>
        )}
      </div>
    </div>
  );
}

function TheoryTab({ experiment }) {
  return (
    <div className="cols">
      <div>
        <div className="panel">
          <h2>Learning objective</h2>
          <p>{experiment.goal}</p>
          <h2 style={{ marginTop: 18 }}>Concept explanation</h2>
          <p>{experiment.details}</p>
          <div className="formula">{experiment.formula}</div>
          <p className="muted">
            Interpret the symbols in the context of this experiment. The formula
            is a compact mathematical description of the learning method.
          </p>
        </div>
        <div className="panel">
          <h3>Dataset and features</h3>
          <p>
            <b>{experiment.dataset}</b>
          </p>
          <p>
            Dataset source:{' '}
            <a href={experiment.url} target="_blank" rel="noopener">
              Open original resource ↗
            </a>
          </p>
          <p>
            Before modelling, inspect feature types, missing values,
            distributions, class balance and possible data leakage. Keep the test
            set separate from model fitting.
          </p>
        </div>
      </div>
      <div>
        <div className="panel">
          <h3>Key ideas to remember</h3>
          <ul>
            <li>Identify the input features and target or learning objective.</li>
            <li>Understand the assumptions made by the algorithm.</li>
            <li>Check how preprocessing affects the result.</li>
            <li>Choose evaluation measures suited to the task.</li>
            <li>Interpret the output rather than reporting a score alone.</li>
          </ul>
        </div>
        <div className="callout">
          Teaching note: use the playground first, then return to this
          explanation and connect each control to a mathematical quantity.
        </div>
      </div>
    </div>
  );
}

function AlgorithmTab({ experiment }) {
  return (
    <div className="cols">
      <div className="panel">
        <h2>Algorithm workflow</h2>
        <ol>
          {experiment.steps.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ol>
        <h3 style={{ marginTop: 17 }}>Pseudocode / learning outline</h3>
        <div className="code">
          <pre>{PSEUDOCODE[experiment.id]}</pre>
        </div>
      </div>
      <div className="panel">
        <h3>Implementation checklist</h3>
        <ul>
          <li>Load the prescribed dataset.</li>
          <li>Inspect and clean the data.</li>
          <li>Choose input features and target.</li>
          <li>Split training and test data appropriately.</li>
          <li>Fit the algorithm using training data only.</li>
          <li>Evaluate and interpret test results.</li>
        </ul>
        <div className="warning">
          The playground is a teaching simulation. For assessed practical work,
          train the actual algorithm using the prescribed dataset and report
          measured results.
        </div>
      </div>
    </div>
  );
}

function ResourcesTab({ experiment }) {
  return (
    <div className="cols">
      <div className="panel">
        <h2>Further learning resources</h2>
        <p>
          Use these references to deepen your understanding and explore
          implementations.
        </p>
        <div className="linklist">
          {experiment.links.map(([label, href], i) => (
            <a key={i} href={href} target="_blank" rel="noopener">
              ↗ {label}
            </a>
          ))}
        </div>
        <h3 style={{ marginTop: 18 }}>Dataset source</h3>
        <a
          className="datasetlink"
          href={experiment.url}
          target="_blank"
          rel="noopener"
        >
          {experiment.url}
        </a>
      </div>
      <div className="panel">
        <h3>Suggested study activity</h3>
        <ol>
          <li>Read the algorithm documentation.</li>
          <li>Identify the assumptions and important parameters.</li>
          <li>Run the interactive example and record what changes.</li>
          <li>Reproduce the experiment using the prescribed dataset.</li>
          <li>Compare your observed results with the concept demonstration.</li>
        </ol>
      </div>
    </div>
  );
}

function QuizTab({ experiment }) {
  const [selected, setSelected] = useState({});
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    setSelected({});
    setChecked(false);
  }, [experiment.id]);

  const score = experiment.quiz.reduce(
    (acc, q, i) => (selected[i] === q[2] ? acc + 1 : acc),
    0
  );

  return (
    <div className="cols">
      <div className="panel">
        <h2>Knowledge check</h2>
        {experiment.quiz.map((q, i) => {
          const isCorrect = selected[i] === q[2];
          return (
            <div key={i}>
              <div className="quizq">
                {i + 1}. {q[0]}
              </div>
              {q[1].map((a, j) => (
                <label key={j} className="option">
                  <input
                    type="radio"
                    name={`quiz${i}`}
                    value={j}
                    checked={selected[i] === j}
                    onChange={() =>
                      setSelected((prev) => ({ ...prev, [i]: j }))
                    }
                  />{' '}
                  {a}
                </label>
              ))}
              <div
                className="feedback"
                id={`fb${i}`}
                style={
                  checked
                    ? { color: isCorrect ? 'var(--green)' : 'var(--orange)' }
                    : undefined
                }
              >
                {checked
                  ? isCorrect
                    ? 'Correct ✓'
                    : 'Not quite. Review the concept and try again.'
                  : ''}
              </div>
            </div>
          );
        })}
        <button
          className="primary"
          id="checkQuiz"
          onClick={() => setChecked(true)}
        >
          Check answers
        </button>
        <b id="quizScore" style={{ fontSize: 11, marginLeft: 10 }}>
          {checked ? `Score: ${score}/${experiment.quiz.length}` : ''}
        </b>
      </div>
      <div className="panel">
        <h3>Viva voce prompts</h3>
        <ol>
          <li>Explain the objective of this experiment.</li>
          <li>Describe the algorithm and its key assumptions.</li>
          <li>Which parameters can affect the output?</li>
          <li>Which evaluation metric would you select and why?</li>
          <li>What limitations should be considered?</li>
          <li>How would you improve the experiment?</li>
        </ol>
      </div>
    </div>
  );
}

const TABS = [
  ['play', 'Interactive playground'],
  ['theory', 'Theory & mathematics'],
  ['algorithm', 'Algorithm & steps'],
  ['resources', 'Further learning'],
  ['quiz', 'Quiz & viva'],
];

export default function ExperimentDetail({
  active,
  experiment,
  isDone,
  tab,
  onTabChange,
  onBack,
  onToggleDone,
}) {
  return (
    <section className={`view${active ? ' active' : ''}`} id="experiment">
      <button className="back" id="back" onClick={onBack}>
        ← Back to dashboard
      </button>
      <div className="detailhead">
        <div>
          <div className="eyebrow" id="expEyebrow">
            EXPERIMENT {String(experiment.id).padStart(2, '0')} ·{' '}
            {experiment.alg.toUpperCase()}
          </div>
          <h1 id="expTitle">{experiment.title}</h1>
          <p id="expSub">{experiment.short}</p>
        </div>
        <button
          className={`primary${isDone ? ' complete' : ''}`}
          id="markDone"
          onClick={onToggleDone}
        >
          {isDone ? '✓ Completed · Undo' : '✓ Mark as completed'}
        </button>
      </div>
      <div className="tabs">
        {TABS.map(([id, label]) => (
          <button
            key={id}
            className={`tab${tab === id ? ' active' : ''}`}
            data-tab={id}
            onClick={() => onTabChange(id)}
          >
            {label}
          </button>
        ))}
      </div>
      <div id="tabContent">
        {tab === 'play' && <PlayTab experiment={experiment} />}
        {tab === 'theory' && <TheoryTab experiment={experiment} />}
        {tab === 'algorithm' && <AlgorithmTab experiment={experiment} />}
        {tab === 'resources' && <ResourcesTab experiment={experiment} />}
        {tab === 'quiz' && <QuizTab experiment={experiment} />}
      </div>
    </section>
  );
}
