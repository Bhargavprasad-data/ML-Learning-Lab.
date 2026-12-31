import { useState } from 'react';

const SPAM_WORDS = {
  free: 0.85,
  win: 0.9,
  prize: 0.9,
  claim: 0.8,
  urgent: 0.7,
  offer: 0.7,
  click: 0.65,
  now: 0.6,
};
const HAM_WORDS = {
  meeting: 0.85,
  project: 0.8,
  attached: 0.8,
  review: 0.7,
  schedule: 0.7,
  thanks: 0.8,
  team: 0.8,
};

export default function SpamDemo() {
  const [text, setText] = useState('');
  const [pred, setPred] = useState('Awaiting message');
  const [reason, setReason] = useState(
    'Toy word probabilities are used for explanation, not a trained Spambase model.'
  );
  const [spamScore, setSpamScore] = useState('—');
  const [hamScore, setHamScore] = useState('—');

  function classify(value = text) {
    const words = value.toLowerCase().match(/[a-z]+/g) || [];
    let ss = 1;
    let hs = 1;
    const hit = [];
    words.forEach((w) => {
      if (SPAM_WORDS[w]) {
        ss *= SPAM_WORDS[w];
        hs *= 1 - SPAM_WORDS[w];
        hit.push(w + ' → spam evidence');
      }
      if (HAM_WORDS[w]) {
        hs *= HAM_WORDS[w];
        ss *= 1 - HAM_WORDS[w];
        hit.push(w + ' → non-spam evidence');
      }
    });
    if (!words.length) {
      setPred('Enter a message');
      return;
    }
    const total = ss + hs;
    const sp = ss / total;
    const hp = hs / total;
    setPred(sp >= hp ? 'Likely spam (toy model)' : 'Likely non-spam (toy model)');
    setSpamScore((sp * 100).toFixed(1) + '%');
    setHamScore((hp * 100).toFixed(1) + '%');
    setReason(
      hit.length
        ? hit.join('; ')
        : 'No words from the small teaching lexicon were found.'
    );
  }

  function loadExample() {
    const example = 'Congratulations! Claim your free prize now';
    setText(example);
    classify(example);
  }

  return (
    <div className="panel">
      <h2>Naive Bayes spam classifier: toy word model</h2>
      <p>
        Enter a message. The transparent teaching lexicon counts selected words
        and computes illustrative class scores.
      </p>
      <textarea
        id="spamText"
        rows="3"
        placeholder="Example: Congratulations! Claim your free prize now"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="actions">
        <button className="primary" id="checkSpam" onClick={() => classify()}>
          Classify message
        </button>
        <button className="secondary" id="spamExample" onClick={loadExample}>
          Load example
        </button>
      </div>
      <div className="result">
        <small>Illustrative prediction</small>
        <strong id="spamPred">{pred}</strong>
        <span className="muted" id="spamReason">
          {reason}
        </span>
      </div>
      <div className="metrics">
        <div className="metric">
          <small>Spam score</small>
          <b id="spamScore">{spamScore}</b>
        </div>
        <div className="metric">
          <small>Non-spam score</small>
          <b id="hamScore">{hamScore}</b>
        </div>
      </div>
    </div>
  );
}
