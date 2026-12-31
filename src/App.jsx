import { useEffect, useRef, useState } from 'react';
import { EXPERIMENTS } from './data/experiments';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Dashboard from './components/Dashboard';
import ExperimentDetail from './components/ExperimentDetail';
import ProgressView from './components/ProgressView';
import TutorWidget from './components/TutorWidget';

export default function App() {
  const [view, setView] = useState('dashboard');
  const [current, setCurrent] = useState(0);
  const [tab, setTab] = useState('play');
  const [search, setSearch] = useState('');
  const [sideOpen, setSideOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [toastShow, setToastShow] = useState(false);
  const toastTimerRef = useRef(null);

  const [done, setDone] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('r24InteractiveDone') || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  function showView(id) {
    setView(id);
    setSideOpen(false);
    window.scrollTo(0, 0);
  }

  function openExp(i) {
    setCurrent(i);
    setTab('play');
    showView('experiment');
  }

  function toast(msg) {
    setToastMsg(msg);
    setToastShow(true);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastShow(false);
    }, 2000);
  }

  function toggleDone() {
    setDone((prev) => {
      const next = prev.includes(current)
        ? prev.filter((x) => x !== current)
        : [...prev, current];
      localStorage.setItem('r24InteractiveDone', JSON.stringify(next));
      return next;
    });
    toast('Learning progress updated');
  }

  const crumb =
    view === 'dashboard'
      ? 'Learning dashboard'
      : view === 'progressView'
        ? 'My learning progress'
        : EXPERIMENTS[current].title;

  return (
    <>
      <div className="layout">
        <Sidebar
          experiments={EXPERIMENTS}
          view={view}
          current={current}
          sideOpen={sideOpen}
          onHome={() => showView('dashboard')}
          onSelectExp={openExp}
          onProgress={() => showView('progressView')}
        />
        <main className="main">
          <Topbar crumb={crumb} onToggleMenu={() => setSideOpen((o) => !o)} />
          <Dashboard
            active={view === 'dashboard'}
            experiments={EXPERIMENTS}
            done={done}
            search={search}
            onSearchChange={setSearch}
            onOpenExp={openExp}
          />
          <ExperimentDetail
            active={view === 'experiment'}
            experiment={EXPERIMENTS[current]}
            experimentIndex={current}
            isDone={done.includes(current)}
            tab={tab}
            onTabChange={setTab}
            onBack={() => showView('dashboard')}
            onToggleDone={toggleDone}
          />
          <ProgressView
            active={view === 'progressView'}
            experiments={EXPERIMENTS}
            done={done}
          />
        </main>
      </div>
      <div className={`toast${toastShow ? ' show' : ''}`} id="toast">
        {toastMsg}
      </div>
      <TutorWidget experiment={EXPERIMENTS[current]} tab={tab} />
    </>
  );
}
