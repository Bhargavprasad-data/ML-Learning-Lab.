import { useState } from 'react';
import { TUTOR_PROFILES } from '../data/tutorProfiles';

const INITIAL_MESSAGE =
  'Hello! 👋 I’m your virtual ML teacher, and Byte is my little lab assistant. Choose an experiment and I’ll help you understand its algorithm, mathematics, graphs and practical observations.';

function getTabLabel(tab) {
  if (tab === 'play') return 'Interactive playground';
  if (tab === 'theory') return 'Theory & mathematics';
  if (tab === 'algorithm') return 'Algorithm & steps';
  if (tab === 'resources') return 'Further learning';
  return 'Quiz & viva';
}

export default function TutorWidget({ experiment, tab }) {
  const [open, setOpen] = useState(false);
  const [reply, setReply] = useState(INITIAL_MESSAGE);
  const [question, setQuestion] = useState('');

  const contextText = experiment
    ? `Currently exploring: Experiment ${experiment.id} · ${experiment.title} · ${getTabLabel(tab)}`
    : 'Currently exploring: Learning dashboard';

  function handleExplain() {
    if (!experiment) {
      setReply(
        'Choose one of the 12 experiments first. I can then explain its objective, algorithm and key mathematical idea.'
      );
      return;
    }
    setReply(
      `${TUTOR_PROFILES[experiment.id].explain}\n\nLearning objective: ${experiment.goal}`
    );
  }

  function handleHint() {
    setReply(
      experiment
        ? TUTOR_PROFILES[experiment.id].hint
        : 'Choose an experiment and I will give you a practical hint for its playground.'
    );
  }

  function handleQuiz() {
    if (!experiment) {
      setReply('Open an experiment to receive a viva question.');
      return;
    }
    setReply(
      `🎓 Viva challenge — Experiment ${experiment.id}\n${TUTOR_PROFILES[experiment.id].viva}\n\nTry answering aloud or write your answer in your notebook. Use the Quiz & Viva tab to check your learning.`
    );
  }

  function handleAsk() {
    const q = question.trim().toLowerCase();
    if (!q) return;
    if (!experiment) {
      setReply(
        'Please open an experiment first. Then ask me about its algorithm, formula, graph, dataset or evaluation.'
      );
      return;
    }
    const p = TUTOR_PROFILES[experiment.id];
    let answer = '';
    if (/formula|equation|math|calculate/.test(q)) {
      answer = `Mathematical idea for ${experiment.title}: ${experiment.formula}\n\n${p.explain}`;
    } else if (/algorithm|steps|workflow|how does/.test(q)) {
      answer = `Algorithm guidance: ${experiment.steps.join(' → ')}\n\n${p.explain}`;
    } else if (/dataset|data|features|target/.test(q)) {
      answer = `Dataset for this experiment: ${experiment.dataset}. Start by identifying the input features and target, inspect missing values and distributions, then keep training and test data separate. Open the Dataset / reference link in the experiment workspace for the source.`;
    } else if (/graph|plot|visual|chart/.test(q)) {
      answer = `For the graph, change one control at a time and compare the plot before and after. Describe the axes, the pattern, and what the selected algorithm is doing. ${p.hint}`;
    } else if (/metric|accuracy|mae|mse|rmse|r2|precision|recall|f1/.test(q)) {
      answer =
        'Choose evaluation metrics that match the task. For regression, MAE and RMSE measure prediction error in target units (RMSE penalizes larger errors more); R² describes explained variance relative to a mean baseline. For classification, inspect precision, recall, F1 and the confusion matrix.';
    } else if (/hint|help|stuck/.test(q)) {
      answer = p.hint;
    } else if (/quiz|viva|question/.test(q)) {
      answer = p.viva;
    } else {
      answer = `Good question! I can guide you on the algorithm, formula, dataset, graph or evaluation.\n\nFor this experiment: ${p.explain}\n\nTry asking: “Explain the formula”, “How does the algorithm work?”, or “Give me a hint”.`;
    }
    setReply(answer);
    setQuestion('');
  }

  function handleRead() {
    if (!('speechSynthesis' in window)) {
      setReply(
        'Speech output is not available in this browser. You can still read the explanation above.'
      );
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(reply);
    utter.lang = 'en-IN';
    utter.rate = 0.96;
    window.speechSynthesis.speak(utter);
  }

  return (
    <>
      <div
        className={`tutor-panel${open ? ' open' : ''}`}
        id="tutorPanel"
        role="dialog"
        aria-label="Virtual machine learning teacher"
        aria-modal="false"
      >
        <div className="tutor-head">
          <img
            src="/tutor-avatar.gif"
            alt="Dr. N. Sushma Rani animated virtual teacher"
          />
          <div>
            <strong>Dr. Sushma Rani &amp; Byte 🤖</strong>
            <small>
              Your interactive ML teaching companions
              <br />
              Here to explain, guide and quiz you
            </small>
          </div>
          <button
            className="tutor-close"
            id="tutorClose"
            aria-label="Close tutor"
            onClick={() => setOpen(false)}
          >
            ✕
          </button>
        </div>
        <div className="tutor-body">
          <div className="tutor-context" id="tutorContext">
            {contextText}
          </div>
          <span className="tutor-tag">GUIDED LEARNING ASSISTANT</span>
          <div className="tutor-bubble" id="tutorReply" aria-live="polite">
            {reply}
          </div>
          <div className="tutor-actions">
            <button id="tutorExplain" onClick={handleExplain}>
              📘 Explain this topic
            </button>
            <button id="tutorHint" onClick={handleHint}>
              💡 Give me a hint
            </button>
            <button id="tutorQuiz" onClick={handleQuiz}>
              ❓ Ask me a viva question
            </button>
            <button id="tutorRead" onClick={handleRead}>
              🔊 Read explanation aloud
            </button>
          </div>
          <div className="tutor-ask">
            <input
              id="tutorQuestion"
              type="text"
              placeholder="Ask about the current experiment…"
              aria-label="Ask the virtual teacher"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(ev) => {
                if (ev.key === 'Enter') handleAsk();
              }}
            />
            <button id="tutorAsk" onClick={handleAsk}>
              Ask
            </button>
          </div>
          <div className="tutor-foot">
            This is a built-in, browser-based teaching assistant. Its guided
            explanations work offline; it is not a live generative-AI chatbot
            and does not send student questions to a server.
          </div>
        </div>
      </div>
      <button
        className="tutor-launch"
        id="tutorLaunch"
        aria-expanded={String(open)}
        aria-controls="tutorPanel"
        onClick={() => setOpen((prev) => !prev)}
      >
        <img
          src="/tutor-avatar.gif"
          alt="Dr. N. Sushma Rani animated virtual teacher"
        />
        <span>Meet your ML teacher</span>
        <span aria-hidden="true">💬</span>
      </button>
    </>
  );
}
