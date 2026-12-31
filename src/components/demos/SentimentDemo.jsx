import { useState } from 'react';

const POS = [
  'love',
  'loved',
  'excellent',
  'amazing',
  'wonderful',
  'great',
  'beautiful',
  'brilliant',
  'enjoyed',
  'best',
  'funny',
  'moving',
];
const NEG = [
  'hate',
  'hated',
  'awful',
  'boring',
  'terrible',
  'poor',
  'worst',
  'bad',
  'waste',
  'disappointing',
  'dull',
  'weak',
];

export default function SentimentDemo() {
  const [text, setText] = useState('');
  const [posCount, setPosCount] = useState(0);
  const [negCount, setNegCount] = useState(0);
  const [pred, setPred] = useState('Awaiting review');
  const [why, setWhy] = useState(
    'This transparent lexicon demo is not a trained IMDB sentiment model.'
  );

  function analyse(value = text) {
    const words = value.toLowerCase().match(/[a-z]+/g) || [];
    const p = words.filter((w) => POS.includes(w));
    const n = words.filter((w) => NEG.includes(w));
    setPosCount(p.length);
    setNegCount(n.length);
    setPred(
      !words.length
        ? 'Enter a review'
        : p.length > n.length
          ? 'Positive (toy lexicon)'
          : n.length > p.length
            ? 'Negative (toy lexicon)'
            : 'Neutral / insufficient evidence'
    );
    setWhy(
      'Positive words: ' +
        (p.join(', ') || 'none') +
        ' · Negative words: ' +
        (n.join(', ') || 'none') +
        '. This is a small rule-based teaching example.'
    );
  }

  function loadSample() {
    const sample =
      'The story was wonderful and the acting was brilliant, but the ending was disappointing';
    setText(sample);
    analyse(sample);
  }

  return (
    <div className="panel">
      <h2>Movie review sentiment explorer</h2>
      <p>
        Enter a review and inspect positive and negative word evidence from a
        small teaching lexicon.
      </p>
      <textarea
        id="reviewText"
        rows="4"
        placeholder="I loved the story, acting and beautiful music..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="actions">
        <button className="primary" id="analyseReview" onClick={() => analyse()}>
          Analyse sentiment
        </button>
        <button className="secondary" id="reviewExample" onClick={loadSample}>
          Load sample review
        </button>
      </div>
      <div className="result">
        <small>Illustrative sentiment</small>
        <strong id="sentimentPred">{pred}</strong>
        <span className="muted" id="sentimentWhy">
          {why}
        </span>
      </div>
      <div className="metrics">
        <div className="metric">
          <small>Positive evidence</small>
          <b id="posCount">{posCount}</b>
        </div>
        <div className="metric">
          <small>Negative evidence</small>
          <b id="negCount">{negCount}</b>
        </div>
      </div>
    </div>
  );
}
