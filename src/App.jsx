import { useEffect, useMemo, useRef, useState } from "react";
import { questions, questionGroups, TOTAL_QUESTIONS } from "./questions.js";
import { debugTasks, codingTasks } from "./labs.js";
import { DebuggingLab, CodingLab, CognitiveHub, MotionChallenge, GridChallenge, BehavioralLab } from "./Labs.jsx";

const STORAGE_KEY = "exceller-practice-progress-v1";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: "home" },
  { id: "assessment", label: "Assessment rounds", icon: "layers" },
  { id: "addons", label: "Add-on practice", icon: "plus" },
  { id: "debug", label: "Debugging lab", icon: "code" },
  { id: "coding", label: "AI coding lab", icon: "bot" },
  { id: "cognitive", label: "Cognitive practice", icon: "grid" },
];

const pageTitles = {
  dashboard: "Practice workspace",
  assessment: "Assessment rounds",
  addons: "Add-on practice",
  debug: "Debugging lab",
  coding: "AI-assisted coding",
  cognitive: "Cognitive practice",
  full: "Full sequence simulation",
  results: "Practice review",
};

function Icon({ name, size = 18 }) {
  const paths = {
    home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9M9 20v-6h6v6" /></>,
    layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 16l9 5 9-5" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    code: <><path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14" /></>,
    bot: <><rect x="4" y="7" width="16" height="13" rx="3" /><path d="M12 3v4M8 12h.01M16 12h.01M9 16h6M2 12h2M20 12h2" /></>,
    grid: <><rect x="3" y="3" width="8" height="8" rx="1.5" /><rect x="13" y="3" width="8" height="8" rx="1.5" /><rect x="3" y="13" width="8" height="8" rx="1.5" /><rect x="13" y="13" width="8" height="8" rx="1.5" /></>,
    menu: <><path d="M4 6h16M4 12h16M4 18h16" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
    check: <><path d="m5 12 4 4L19 6" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    flag: <><path d="M5 21V5" /><path d="M5 5c5-4 9 4 14 0v10c-5 4-9-4-14 0" /></>,
    book: <><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5v-17Z" /><path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20" /></>,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
    play: <><path d="m8 5 11 7-11 7V5Z" /></>,
    search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
    target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></>,
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name] || paths.grid}</svg>;
}

function freshProgress() {
  return { attempts: [], touched: [], debugDone: [], codingDone: [], cognitiveDone: [] };
}

function readProgress() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    return value && typeof value === "object" ? { ...freshProgress(), ...value } : freshProgress();
  } catch {
    return freshProgress();
  }
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return String(minutes).padStart(2, "0") + ":" + String(remainder).padStart(2, "0");
}

function shuffle(values) {
  const copy = [...values];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function technicalSet() {
  const ai = shuffle(questions.filter((item) => item.groupId === "ai")).slice(0, 20);
  const technicalGroups = ["programming", "dsa", "software", "engineering"];
  const technical = technicalGroups.flatMap((groupId) =>
    shuffle(questions.filter((item) => item.groupId === groupId)).slice(0, 5)
  );
  return [...ai, ...technical];
}

function App() {
  const [page, setPage] = useState("dashboard");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [session, setSession] = useState(null);
  const [result, setResult] = useState(null);
  const [fullRun, setFullRun] = useState(null);
  const [progress, setProgress] = useState(readProgress);
  const [addonTab, setAddonTab] = useState("questions");
  const [bankGroup, setBankGroup] = useState("all");
  const [bankDifficulty, setBankDifficulty] = useState("Advanced");
  const [bankPage, setBankPage] = useState(0);
  const [bankSearch, setBankSearch] = useState("");
  const [answerFilter, setAnswerFilter] = useState("all");
  const finishRef = useRef(null);
  const lastDrillIds = useRef([]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  function rememberQuestions(ids) {
    setProgress((old) => ({ ...old, touched: Array.from(new Set([...old.touched, ...ids])) }));
  }

  function recordMilestone(field, value) {
    setProgress((old) => ({ ...old, [field]: Array.from(new Set([...(old[field] || []), value])) }));
  }

  function startAddonDrill(items, title) {
    const size = Math.min(25, items.length);
    if (!size) return;
    let freshItems = items.filter((item) => !lastDrillIds.current.includes(item.id));
    if (freshItems.length < size) freshItems = items;
    const selected = shuffle(freshItems).slice(0, size);
    lastDrillIds.current = selected.map((item) => item.id);
    startTest(selected, title, 0, null, "practice");
  }

  function startTest(items, title, seconds = 0, sequenceKey = null, mode = "timed") {
    setResult(null);
    setSession({
      id: Date.now() + Math.random(),
      title,
      items,
      index: 0,
      answers: {},
      flagged: [],
      remaining: seconds,
      timed: seconds > 0,
      mode,
      sequenceKey,
    });
    setPage(sequenceKey ? "full" : "assessment");
  }

  function finishTest() {
    if (!session) return;
    const active = session;
    const correct = active.items.filter((item) => active.answers[item.id] === item.answer).length;
    const attempted = Object.keys(active.answers).length;
    const summary = {
      title: active.title,
      score: correct,
      total: active.items.length,
      attempted,
      date: new Date().toISOString(),
    };
    setProgress((old) => ({
      ...old,
      touched: Array.from(new Set([...old.touched, ...Object.keys(active.answers)])),
      attempts: [summary, ...old.attempts].slice(0, 40),
    }));
    setSession(null);
    if (active.sequenceKey) {
      setFullRun((old) => ({
        ...old,
        scores: { ...(old?.scores || {}), [active.sequenceKey]: summary },
        step: active.sequenceKey === "technical" ? "debug" : "behavior",
      }));
      setPage("full");
      return;
    }
    setResult({ session: active, summary });
    setPage("results");
  }

  finishRef.current = finishTest;

  useEffect(() => {
    if (!session?.timed) return undefined;
    const timer = window.setInterval(() => {
      setSession((old) => old ? { ...old, remaining: Math.max(0, old.remaining - 1) } : old);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [session?.id, session?.timed]);

  useEffect(() => {
    if (session?.timed && session.remaining === 0) finishRef.current?.();
  }, [session?.id, session?.remaining, session?.timed]);

  function openPage(next) {
    setMobileNavOpen(false);
    setSession(null);
    setResult(null);
    if (next !== "full") setFullRun(null);
    setPage(next);
  }

  function startFullSequence() {
    setSession(null);
    setResult(null);
    setFullRun({ active: true, step: "intro", scores: {} });
    setPage("full");
  }

  function updateFull(step, scores) {
    setFullRun((old) => ({ ...old, step, scores: scores || old?.scores || {} }));
  }

  const activeTitle = pageTitles[page] || "Practice workspace";
  const touchedCount = progress.touched.length;
  const attemptTotals = progress.attempts.reduce((acc, attempt) => {
    acc.correct += attempt.score;
    acc.total += attempt.total;
    return acc;
  }, { correct: 0, total: 0 });
  const accuracy = attemptTotals.total ? Math.round((attemptTotals.correct / attemptTotals.total) * 100) : null;

  let content;
  if (session) {
    content = (
      <QuestionSession
        session={session}
        onAnswer={(id, answer) => {
          setSession((old) => ({ ...old, answers: { ...old.answers, [id]: answer } }));
          rememberQuestions([id]);
        }}
        onFlag={(id) => setSession((old) => ({ ...old, flagged: old.flagged.includes(id) ? old.flagged.filter((item) => item !== id) : [...old.flagged, id] }))}
        onNavigate={(index) => setSession((old) => ({ ...old, index }))}
        onSubmit={finishTest}
      />
    );
  } else if (result) {
    content = <ResultsView result={result} onRetake={() => startTest(result.session.items, result.session.title, result.session.timed ? 45 * 60 : 0, null, result.session.mode)} onBank={() => openPage("addons")} />;
  } else if (fullRun?.active) {
    content = (
      <FullSequence
        fullRun={fullRun}
        onStartTechnical={() => startTest(technicalSet(), "Technical module", 45 * 60, "technical")}
        onStartLogic={() => startTest(shuffle(questions.filter((item) => item.groupId === "logical")).slice(0, 20), "Logical reasoning", 25 * 60, "logic")}
        onStep={updateFull}
        progress={progress}
        onDebugDone={(taskId) => {
          recordMilestone("debugDone", taskId);
          updateFull("coding");
        }}
        onCodingDone={(taskId) => {
          recordMilestone("codingDone", taskId);
          updateFull("motion");
        }}
        onMotionDone={() => { recordMilestone("cognitiveDone", "motion"); updateFull("grid"); }}
        onGridDone={() => { recordMilestone("cognitiveDone", "grid"); updateFull("logic"); }}
        onBehaviorDone={() => { recordMilestone("cognitiveDone", "behavior"); updateFull("summary"); }}
        onFinish={() => { setFullRun(null); setPage("dashboard"); }}
      />
    );
  } else {
    switch (page) {
      case "assessment":
        content = (
          <AssessmentStart
            startFull={() => startTest(technicalSet(), "Technical module", 45 * 60)}
            startAI={() => startTest(shuffle(questions.filter((item) => item.groupId === "ai")).slice(0, 20), "AI Literacy practice", 22 * 60)}
            startTech={() => startTest(shuffle(questions.filter((item) => item.lane === "Technical")).slice(0, 20), "Technical assessment practice", 23 * 60)}
            startLogic={() => startTest(shuffle(questions.filter((item) => item.groupId === "logical")).slice(0, 20), "Logical reasoning practice", 25 * 60)}
            startFullSequence={startFullSequence}
          />
        );
        break;
      case "addons":
        content = (
          <AddonsView
            activeTab={addonTab}
            setActiveTab={setAddonTab}
            bankGroup={bankGroup}
            setBankGroup={(value) => { setBankGroup(value); setBankPage(0); }}
            bankDifficulty={bankDifficulty}
            setBankDifficulty={(value) => { setBankDifficulty(value); setBankPage(0); }}
            bankPage={bankPage}
            setBankPage={setBankPage}
            search={bankSearch}
            setSearch={(value) => { setBankSearch(value); setBankPage(0); }}
            answerFilter={answerFilter}
            setAnswerFilter={setAnswerFilter}
            startDrill={startAddonDrill}
            openDebug={() => openPage("debug")}
            openCoding={() => openPage("coding")}
            openCognitive={() => openPage("cognitive")}
          />
        );
        break;
      case "debug":
        content = <DebuggingLab completed={progress.debugDone} onComplete={(id) => recordMilestone("debugDone", id)} />;
        break;
      case "coding":
        content = <CodingLab completed={progress.codingDone} onComplete={(id) => recordMilestone("codingDone", id)} />;
        break;
      case "cognitive":
        content = (
          <CognitiveHub
            completed={progress.cognitiveDone}
            onComplete={(id) => recordMilestone("cognitiveDone", id)}
            startLogic={() => startTest(shuffle(questions.filter((item) => item.groupId === "logical")).slice(0, 20), "Logical reasoning practice", 25 * 60)}
          />
        );
        break;
      case "results":
        content = <div />;
        break;
      default:
        content = (
          <Dashboard
            accuracy={accuracy}
            touchedCount={touchedCount}
            completedDebug={progress.debugDone.length}
            completedCoding={progress.codingDone.length}
            onStart={() => startTest(technicalSet(), "Technical module", 45 * 60)}
            onStartFull={startFullSequence}
            onOpen={openPage}
          />
        );
    }
  }

  return (
    <div className="app-shell">
      <Sidebar page={page} openPage={openPage} open={mobileNavOpen} close={() => setMobileNavOpen(false)} />
      <div className="main-column">
        <header className="topbar">
          <button className="mobile-menu icon-button" aria-label="Open navigation" onClick={() => setMobileNavOpen(true)}><Icon name="menu" /></button>
          <div className="topbar-title">
            <span className="topbar-product">EXCELLER PRACTICE LAB</span>
            <span className="topbar-page">{session ? session.title : activeTitle}</span>
          </div>
          <div className="topbar-actions">
            <button className="top-addons" onClick={() => openPage("addons")}><Icon name="plus" size={16} /><span>Add-on practice</span><b>{TOTAL_QUESTIONS}</b></button>
            <div className="user-chip"><span className="avatar">NC</span><span className="user-name">Nitish Chauhan</span></div>
          </div>
        </header>
        <main className="page-content">
          {session?.sequenceKey && <FullRunStrip step={session.sequenceKey === "technical" ? "technical" : "logic"} />}
          {content}
        </main>
        <footer className="site-footer">
          <span>Independent practice material. Your answers and progress stay in this browser.</span>
          <a href="https://www.capgemini.com/in-en/careers/join-capgemini/recruitment-process/" target="_blank" rel="noreferrer">Capgemini India recruitment guidance <Icon name="arrow" size={14} /></a>
        </footer>
      </div>
    </div>
  );
}

function Sidebar({ page, openPage, open, close }) {
  return (
    <>
      <button className={"nav-scrim" + (open ? " visible" : "")} aria-label="Close navigation" onClick={close} />
      <aside className={"sidebar" + (open ? " open" : "")}>
        <div className="brand-row">
          <div className="brand-mark" aria-hidden="true">EL</div>
          <div><strong>Exceller</strong><span>Practice Lab</span></div>
          <button className="icon-button nav-close" aria-label="Close navigation" onClick={close}><Icon name="close" /></button>
        </div>
        <div className="sidebar-label">WORKSPACE</div>
        <nav className="primary-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <button key={item.id} className={"nav-item" + (page === item.id || (page === "results" && item.id === "assessment") || (page === "full" && item.id === "assessment") ? " active" : "")} onClick={() => openPage(item.id)}>
              <Icon name={item.icon} />
              <span>{item.label}</span>
              {item.id === "addons" && <b className="nav-count">{TOTAL_QUESTIONS}</b>}
            </button>
          ))}
        </nav>
        <div className="sidebar-rule" />
        <div className="sidebar-label">YOUR PATH</div>
        <div className="side-stage complete"><span className="stage-mark"><Icon name="check" size={13} /></span><span><b>Round 1</b><small>English Communication</small></span><i>Done</i></div>
        <button className="side-stage current" onClick={() => openPage("assessment")}><span className="stage-mark">2</span><span><b>Round 2</b><small>Technical module</small></span><Icon name="chevron" size={15} /></button>
        <button className="side-stage" onClick={() => openPage("debug")}><span className="stage-mark">3</span><span><b>Round 3</b><small>Debugging</small></span><Icon name="chevron" size={15} /></button>
        <button className="side-stage" onClick={() => openPage("coding")}><span className="stage-mark">4</span><span><b>Round 4</b><small>AI-assisted coding</small></span><Icon name="chevron" size={15} /></button>
        <button className="side-stage" onClick={() => openPage("cognitive")}><span className="stage-mark">5</span><span><b>Round 5</b><small>Cognitive assessment</small></span><Icon name="chevron" size={15} /></button>
        <div className="sidebar-bottom">
          <div className="local-note"><Icon name="shield" size={16} /><span>Practice data stays on this device</span></div>
          <div className="sidebar-user"><span className="avatar">NC</span><span><b>Nitish Chauhan</b><small>Candidate workspace</small></span></div>
        </div>
      </aside>
    </>
  );
}

function Dashboard({ accuracy, touchedCount, completedDebug, completedCoding, onStart, onStartFull, onOpen }) {
  return (
    <div className="page-stack">
      <section className="welcome-panel">
        <div className="welcome-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> NEXT UP · ROUND 2</p>
          <h1>Your English round is done.<br /><span>Now practise what comes next.</span></h1>
          <p>Work through AI literacy, technical concepts, debugging, AI coding, and cognitive drills in one focused workspace.</p>
          <div className="welcome-actions">
            <button className="button primary" onClick={onStart}>Start technical mock <Icon name="arrow" size={16} /></button>
            <button className="button quiet" onClick={() => onOpen("addons")}>Browse {TOTAL_QUESTIONS} questions</button>
          </div>
        </div>
        <div className="welcome-stamp" aria-label="Round 1 English Communication completed">
          <div className="stamp-ring"><Icon name="check" size={22} /></div>
          <div><strong>ROUND 1</strong><span>Communication</span><b>COMPLETED</b></div>
        </div>
      </section>

      <section className="stat-row" aria-label="Practice statistics">
        <Stat label="Questions seen" value={String(touchedCount)} note="Across your practice" icon="book" />
        <Stat label="Practice accuracy" value={accuracy === null ? "—" : accuracy + "%"} note={accuracy === null ? "Shown after your first mock" : "From completed sets"} icon="target" />
        <Stat label="Debugging patterns" value={String(completedDebug) + " / " + debugTasks.length} note="Java, C, and C++ examples" icon="code" />
        <Stat label="Coding prompts" value={String(completedCoding) + " / " + codingTasks.length} note="Guided practice tasks" icon="bot" />
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div><p className="eyebrow">YOUR ASSESSMENT PATH</p><h2>Rounds 2 to 5</h2></div>
          <button className="text-button" onClick={onStartFull}>Start full sequence <Icon name="arrow" size={15} /></button>
        </div>
        <div className="path-list">
          <PathRow number="02" title="Technical module" detail="20 AI Literacy + 20 Technical MCQs" time="~45 min" action="Open mock" onClick={() => onOpen("assessment")} active />
          <PathRow number="03" title="Debugging assessment" detail="Find and correct a code issue" time="~20 min" action="Open lab" onClick={() => onOpen("debug")} />
          <PathRow number="04" title="AI-assisted coding" detail="Prompt, plan, review, and test a solution" time="Practice" action="Open lab" onClick={() => onOpen("coding")} />
          <PathRow number="05" title="Cognitive assessment" detail="Motion, grid memory, logical reasoning, and behavior" time="~68 min" action="Open drills" onClick={() => onOpen("cognitive")} />
        </div>
        <div className="inline-note"><Icon name="clock" size={17} /><span>The full sequence follows the supplied guidelines. Standalone drills are for preparation; use the live assessment instructions for the real test.</span></div>
      </section>

      <section className="addon-callout">
        <div className="addon-symbol"><Icon name="plus" size={20} /></div>
        <div><h3>Need more practice before the mock?</h3><p>Open the Add-on bank for every question, topic filters, debugging patterns, and cognitive exercises.</p></div>
        <button className="button outline" onClick={() => onOpen("addons")}>Explore add-ons <Icon name="arrow" size={15} /></button>
      </section>
    </div>
  );
}

function Stat({ label, value, note, icon }) {
  return <div className="stat-cell"><span className="stat-icon"><Icon name={icon} size={17} /></span><div><span className="stat-label">{label}</span><strong>{value}</strong><small>{note}</small></div></div>;
}

function PathRow({ number, title, detail, time, action, onClick, active }) {
  return (
    <div className={"path-row" + (active ? " path-active" : "")}>
      <div className="path-number">{number}</div>
      <div className="path-title"><strong>{title}</strong><span>{detail}</span></div>
      <div className="path-time"><Icon name="clock" size={15} />{time}</div>
      <button className="path-action" onClick={onClick}>{action}<Icon name="chevron" size={15} /></button>
    </div>
  );
}

function AssessmentStart({ startFull, startAI, startTech, startLogic, startFullSequence }) {
  const tools = [
    { title: "AI Literacy", count: "20 questions", detail: "AI foundations, prompting, RAG, agents, and responsible AI.", button: "Start AI section", onClick: startAI, icon: "bot" },
    { title: "Technical Assessment", count: "20 questions", detail: "Programming logic, DSA, software, data, and engineering basics.", button: "Start technical section", onClick: startTech, icon: "code" },
    { title: "Logical Reasoning", count: "20 questions", detail: "Sequences, deduction, directions, and quantitative reasoning.", button: "Start reasoning drill", onClick: startLogic, icon: "grid" },
  ];
  return (
    <div className="page-stack">
      <PageIntro kicker="ROUND 2" title="Technical module" description="The supplied framework shows two MCQ sections with 20 questions each and about 45 minutes total. The full mock keeps both sections in one timed run." />
      <section className="assessment-banner">
        <div className="assessment-banner-icon"><Icon name="clock" size={21} /></div>
        <div><strong>40 questions · 45 minutes</strong><span>20 AI Literacy questions, followed by 20 Technical Assessment questions.</span></div>
        <button className="button primary" onClick={startFull}>Start full technical mock <Icon name="arrow" size={16} /></button>
      </section>
      <section className="section-block">
        <div className="section-heading"><div><p className="eyebrow">CHOOSE A PRACTICE SET</p><h2>Study by section</h2></div></div>
        <div className="practice-list">
          {tools.map((tool, index) => <div className="practice-row" key={tool.title}>
            <span className="practice-index">0{index + 1}</span>
            <span className="practice-icon"><Icon name={tool.icon} size={18} /></span>
            <div className="practice-copy"><div><strong>{tool.title}</strong><span className="practice-count">{tool.count}</span></div><p>{tool.detail}</p></div>
            <button className="button outline small" onClick={tool.onClick}>{tool.button}<Icon name="arrow" size={14} /></button>
          </div>)}
        </div>
      </section>
      <section className="full-run-callout">
        <div><p className="eyebrow">ROUNDS 2–5</p><h2>Practise the complete sequence</h2><p>Move from the technical mock through debugging, AI-assisted coding, and all four cognitive activities without leaving the flow.</p></div>
        <button className="button dark" onClick={startFullSequence}><Icon name="play" size={15} /> Start full sequence</button>
      </section>
    </div>
  );
}

function PageIntro({ kicker, title, description, action }) {
  return <div className="page-intro"><div><p className="eyebrow">{kicker}</p><h1>{title}</h1><p>{description}</p></div>{action}</div>;
}

function AddonsView({ activeTab, setActiveTab, bankGroup, setBankGroup, bankDifficulty, setBankDifficulty, bankPage, setBankPage, search, setSearch, answerFilter, setAnswerFilter, startDrill, openDebug, openCoding, openCognitive }) {
  const tabs = [
    ["questions", "Question bank"],
    ["debug", "Debugging patterns"],
    ["coding", "AI coding patterns"],
    ["cognitive", "Cognitive drills"],
  ];
  const filtered = useMemo(() => questions.filter((item) => {
    const matchesGroup = bankGroup === "all" || item.groupId === bankGroup;
    const matchesDifficulty = bankDifficulty === "all" || item.difficulty === bankDifficulty;
    const haystack = (item.prompt + " " + item.topic + " " + item.group).toLowerCase();
    const matchesSearch = haystack.includes(search.trim().toLowerCase());
    return matchesGroup && matchesDifficulty && matchesSearch;
  }), [bankGroup, bankDifficulty, search]);
  useEffect(() => setBankPage(0), [bankGroup, bankDifficulty, search, setBankPage]);
  const pageSize = 25;
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const visibleQuestions = filtered.slice(bankPage * pageSize, (bankPage + 1) * pageSize);
  const setTitle = bankGroup === "all" ? "Mixed advanced practice" : (questionGroups.find((group) => group.id === bankGroup)?.name || "Practice") + " set";
  return (
    <div className="page-stack">
      <PageIntro kicker="ADD-ON PRACTICE" title="Choose a pattern. Practise it until it feels familiar." description="Browse every original question and explore the assessment patterns shown in your supplied videos." />
      <div className="tabs" role="tablist" aria-label="Add-on practice sections">
        {tabs.map(([id, label]) => <button key={id} role="tab" aria-selected={activeTab === id} className={activeTab === id ? "tab active" : "tab"} onClick={() => setActiveTab(id)}>{label}{id === "questions" && <span>{TOTAL_QUESTIONS}</span>}</button>)}
      </div>
      {activeTab === "questions" && <>
        <div className="bank-action-bar">
          <div><strong>Start a fresh question set</strong><span>One click shuffles 25 questions from your current filters. Each attempt draws a different mix from the bank.</span></div>
          <button className="button primary" disabled={!filtered.length} onClick={() => startDrill(filtered, setTitle)}>Generate {Math.min(25, filtered.length)} questions <Icon name="arrow" size={15} /></button>
        </div>
        <div className="bank-toolbar">
          <div className="bank-count"><strong>{filtered.length}</strong><span>matching questions · {TOTAL_QUESTIONS} total</span></div>
          <label className="search-field"><Icon name="search" size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search topics or questions" aria-label="Search questions" /></label>
          <select value={bankGroup} onChange={(event) => setBankGroup(event.target.value)} aria-label="Filter questions by section">
            <option value="all">All sections</option>
            {questionGroups.map((group) => <option key={group.id} value={group.id}>{group.name} ({group.count})</option>)}
          </select>
          <select value={bankDifficulty} onChange={(event) => setBankDifficulty(event.target.value)} aria-label="Filter questions by difficulty">
            <option value="all">All levels</option><option value="Core">Core</option><option value="Advanced">Advanced</option>
          </select>
        </div>
        <div className="bank-layout">
          <aside className="bank-side">
            <p className="eyebrow">QUESTION PATTERNS</p>
            <button className={bankGroup === "all" ? "bank-filter active" : "bank-filter"} onClick={() => setBankGroup("all")}><span>All topics</span><b>{TOTAL_QUESTIONS}</b></button>
            {questionGroups.map((group) => <button key={group.id} className={bankGroup === group.id ? "bank-filter active" : "bank-filter"} onClick={() => setBankGroup(group.id)}><span>{group.name}</span><b>{group.count}</b></button>)}
            <div className="bank-side-divider" />
            <p className="eyebrow">ASSESSMENT SHAPE</p>
            <p className="bank-side-note">The timed mock keeps the 40-question format from your supplied framework. Add-on sets draw from all {TOTAL_QUESTIONS} questions in this practice bank.</p>
            <button className="button primary full-width" disabled={!filtered.length} onClick={() => startDrill(filtered, setTitle)}>Generate {Math.min(25, filtered.length)}-question set <Icon name="arrow" size={15} /></button>
          </aside>
          <div className="question-bank-list">
            {filtered.length === 0 ? <div className="empty-state"><Icon name="search" size={22} /><strong>No questions match that search.</strong><span>Try another topic or clear the section filter.</span></div> :
              visibleQuestions.map((item, index) => <QuestionDisclosure key={item.id} question={item} number={bankPage * pageSize + index + 1} answerFilter={answerFilter} setAnswerFilter={setAnswerFilter} />)}
            {filtered.length > pageSize && <div className="bank-pagination"><span>Page {bankPage + 1} of {pageCount}</span><div><button className="button outline small" disabled={bankPage === 0} onClick={() => setBankPage((page) => page - 1)}>Previous</button><button className="button outline small" disabled={bankPage + 1 >= pageCount} onClick={() => setBankPage((page) => page + 1)}>Next</button></div></div>}
          </div>
        </div>
        <div className="source-note"><Icon name="shield" size={17} /><span>Questions are original practice items. Advanced DSA coverage includes trees, graphs, 2D DP, and additional structures; public reports can vary, so follow your official campus instructions for the live test.</span></div>
      </>}
      {activeTab === "debug" && <PatternIndex title="Debugging patterns" description="The demonstration uses a focused code screen with a question, language choice, editor, and result area. These examples practise common error families." items={debugTasks.map((task) => ({ title: task.title, label: task.language + " · " + task.pattern, detail: task.prompt }))} actionLabel="Open debugging lab" onAction={openDebug} />}
      {activeTab === "coding" && <PatternIndex title="AI-assisted coding patterns" description="Practise the scaffold shown in the video: understand the task, give the assistant a structured prompt, review its reasoning, then test edge cases." items={codingTasks.map((task) => ({ title: task.title, label: task.level, detail: task.statement }))} actionLabel="Open AI coding lab" onAction={openCoding} />}
      {activeTab === "cognitive" && <CognitivePatterns onOpen={openCognitive} />}
    </div>
  );
}

function QuestionDisclosure({ question, number, answerFilter, setAnswerFilter }) {
  const [open, setOpen] = useState(false);
  return (
    <article className={"question-disclosure" + (open ? " expanded" : "")}>
      <button className="question-summary" aria-expanded={open} onClick={() => { setOpen((value) => !value); setAnswerFilter(answerFilter); }}>
        <span className="q-number">Q{String(number).padStart(3, "0")}</span>
          <span className="q-topic">{question.topic}<small className={"q-difficulty " + question.difficulty.toLowerCase()}>{question.difficulty}</small></span>
        <span className="q-prompt">{question.prompt}</span>
        <Icon name="chevron" size={16} />
      </button>
      {open && <div className="question-expanded">
        <p>{question.prompt}</p>
        <div className="question-options">
          {question.choices.map((choice, index) => <div key={choice} className={index === question.answer ? "question-option correct" : "question-option"}><span>{String.fromCharCode(65 + index)}</span>{choice}{index === question.answer && <b>Answer</b>}</div>)}
        </div>
        <div className="answer-explanation"><strong>Why:</strong> {question.explanation}</div>
      </div>}
    </article>
  );
}

function PatternIndex({ title, description, items, actionLabel, onAction }) {
  return <section className="pattern-index">
    <div className="pattern-index-head"><div><p className="eyebrow">PRACTICE LIBRARY</p><h2>{title}</h2><p>{description}</p></div><button className="button primary" onClick={onAction}>{actionLabel}<Icon name="arrow" size={15} /></button></div>
    <div className="pattern-list">{items.map((item, index) => <div className="pattern-row" key={item.title}><span className="pattern-number">{String(index + 1).padStart(2, "0")}</span><div><strong>{item.title}</strong><span className="pattern-tag">{item.label}</span><p>{item.detail}</p></div><Icon name="chevron" size={17} /></div>)}</div>
  </section>;
}

function CognitivePatterns({ onOpen }) {
  return <section className="pattern-index">
    <div className="pattern-index-head"><div><p className="eyebrow">FOUR EXERCISE TYPES</p><h2>Cognitive practice</h2><p>The demo separates planning, visual memory, logical reasoning, and a behavioral questionnaire.</p></div><button className="button primary" onClick={onOpen}>Open cognitive drills <Icon name="arrow" size={15} /></button></div>
    <div className="cognitive-pattern-grid">
      <div><span>06 MIN</span><strong>Motion challenge</strong><p>Plan a route across a board without crossing blocked cells.</p></div>
      <div><span>12 MIN</span><strong>Grid challenge</strong><p>Remember a short pattern, then repeat it in order.</p></div>
      <div><span>~25 MIN</span><strong>Logical reasoning</strong><p>Practise sequences, deduction, directions, and comparisons.</p></div>
      <div><span>25 MIN</span><strong>Behavioral module</strong><p>Respond to paired work-style statements honestly.</p></div>
    </div>
  </section>;
}

function QuestionSession({ session, onAnswer, onFlag, onNavigate, onSubmit }) {
  const [showPalette, setShowPalette] = useState(false);
  const item = session.items[session.index];
  const selected = session.answers[item.id];
  const immediate = session.mode === "practice" && selected !== undefined;
  const answered = Object.keys(session.answers).length;
  const groupOrder = Array.from(new Set(session.items.map((question) => question.group)));
  return (
    <div className="test-stage">
      <div className="test-stage-head">
        <div><span className="test-stage-label"><span className="live-dot" />{session.timed ? "TIMED PRACTICE" : "PRACTICE MODE"}</span><h1>{session.title}</h1><p>{answered} of {session.items.length} answered · {session.flagged.length} marked for review</p></div>
        <div className={"timer-box" + (session.timed && session.remaining < 300 ? " warning" : "")}><Icon name="clock" size={18} /><div><small>TIME LEFT</small><strong aria-live="polite">{session.timed ? formatTime(session.remaining) : "Untimed"}</strong></div></div>
      </div>
      <div className="test-workspace">
        <aside className={"question-rail" + (showPalette ? " mobile-visible" : "")}>
          <div className="rail-heading"><strong>Question list</strong><span>{session.items.length}</span></div>
          <div className="rail-legend"><span><i className="legend-dot answered" />Answered</span><span><i className="legend-dot flagged" />Review</span></div>
          {groupOrder.map((group) => {
            const groupQuestions = session.items.map((question, index) => ({ question, index })).filter(({ question }) => question.group === group);
            return <div className="rail-section" key={group}>
              <span className="rail-section-title">{group}</span>
              <div className="question-grid">{groupQuestions.map(({ question, index }) => <button key={question.id} aria-label={"Question " + (index + 1) + (session.answers[question.id] !== undefined ? ", answered" : "") + (session.flagged.includes(question.id) ? ", marked for review" : "")} className={"question-number" + (session.index === index ? " current" : "") + (session.answers[question.id] !== undefined ? " answered" : "") + (session.flagged.includes(question.id) ? " flagged" : "")} onClick={() => { onNavigate(index); setShowPalette(false); }}>{index + 1}</button>)}</div>
            </div>;
          })}
          <button className="rail-submit" onClick={onSubmit}>Submit practice <Icon name="arrow" size={15} /></button>
        </aside>
        <section className="question-pane" aria-label="Current question">
          <div className="question-pane-top"><div><span className="question-index">QUESTION {String(session.index + 1).padStart(2, "0")} / {String(session.items.length).padStart(2, "0")}</span><span className="question-topic">{item.group} · {item.topic}</span></div><button className={"flag-button" + (session.flagged.includes(item.id) ? " marked" : "")} onClick={() => onFlag(item.id)}><Icon name="flag" size={16} />{session.flagged.includes(item.id) ? "Marked" : "Mark for review"}</button></div>
          <h2 className="question-prompt">{item.prompt}</h2>
          <fieldset className="answer-choice-list">
            <legend className="visually-hidden">Choose one answer</legend>
            {item.choices.map((choice, index) => {
              const isRight = immediate && index === item.answer;
              const isWrong = immediate && selected === index && index !== item.answer;
              return <label key={choice} className={"answer-choice" + (selected === index ? " selected" : "") + (isRight ? " is-correct" : "") + (isWrong ? " is-wrong" : "")}>
                <input type="radio" name={item.id} checked={selected === index} onChange={() => onAnswer(item.id, index)} />
                <span className="answer-letter">{String.fromCharCode(65 + index)}</span>
                <span className="answer-text">{choice}</span>
                {isRight && <span className="answer-badge">Correct</span>}
                {isWrong && <span className="answer-badge wrong">Try again</span>}
              </label>;
            })}
          </fieldset>
          {immediate && <div className="inline-explanation"><strong>{selected === item.answer ? "Correct." : "Review the answer."}</strong> {item.explanation}</div>}
          <div className="question-controls">
            <button className="button quiet" onClick={() => onNavigate(Math.max(0, session.index - 1))} disabled={session.index === 0}>Previous</button>
            <div className="question-control-right">
              <button className="button outline palette-toggle" onClick={() => setShowPalette((value) => !value)}>Question list</button>
              {session.index < session.items.length - 1 ?
                <button className="button primary" onClick={() => onNavigate(session.index + 1)}>Next question <Icon name="arrow" size={15} /></button> :
                <button className="button primary" onClick={onSubmit}>Finish practice <Icon name="check" size={16} /></button>}
            </div>
          </div>
        </section>
      </div>
      <p className="test-disclaimer">Practice simulation only. The live assessment may use different questions, timings, and controls.</p>
    </div>
  );
}

function ResultsView({ result, onRetake, onBank }) {
  const { session, summary } = result;
  const percentage = Math.round(summary.score / summary.total * 100);
  return (
    <div className="page-stack">
      <div className="result-banner">
        <div className="result-icon"><Icon name="check" size={22} /></div>
        <div><p className="eyebrow">PRACTICE COMPLETE</p><h1>{summary.title}</h1><p>Your answers are saved in this browser's practice history.</p></div>
        <div className="result-score"><strong>{summary.score}<span> / {summary.total}</span></strong><small>{percentage}% correct</small></div>
      </div>
      <div className="result-metrics">
        <div><span>Questions answered</span><strong>{summary.attempted} / {summary.total}</strong></div>
        <div><span>Marked for review</span><strong>{session.flagged.length}</strong></div>
        <div><span>Questions to revisit</span><strong>{session.items.filter((item) => session.answers[item.id] !== item.answer).length}</strong></div>
      </div>
      <div className="section-heading result-heading"><div><p className="eyebrow">ANSWER REVIEW</p><h2>Review each explanation</h2></div><div className="result-actions"><button className="button outline" onClick={onBank}>Open question bank</button><button className="button primary" onClick={onRetake}>Retake set</button></div></div>
      <div className="result-review-list">
        {session.items.map((item, index) => {
          const correct = session.answers[item.id] === item.answer;
          return <details key={item.id} className={"result-question" + (correct ? " passed" : " missed")}>
            <summary><span className="result-q-mark">{correct ? <Icon name="check" size={14} /> : "!"}</span><span>Q{String(index + 1).padStart(2, "0")}</span><strong>{item.prompt}</strong><span className="result-status">{correct ? "Correct" : session.answers[item.id] === undefined ? "Skipped" : "Review"}</span></summary>
            <div className="result-explanation"><p><b>Correct answer:</b> {item.choices[item.answer]}</p><p>{item.explanation}</p></div>
          </details>;
        })}
      </div>
    </div>
  );
}

function FullSequence({ fullRun, onStartTechnical, onStartLogic, onStep, progress, onDebugDone, onCodingDone, onMotionDone, onGridDone, onBehaviorDone, onFinish }) {
  const steps = ["Technical", "Debugging", "AI coding", "Motion", "Grid", "Logic", "Behavior"];
  const labels = { intro: "overview", debug: "debugging", coding: "AI coding", motion: "motion", grid: "grid", logic: "logic", behavior: "behavior", summary: "summary" };
  const step = labels[fullRun.step] || "technical";
  return <div className="page-stack full-sequence">
    <FullRunStrip step={step} />
    {fullRun.step === "intro" && <FullIntro onStart={onStartTechnical} />}
    {fullRun.step === "debug" && <DebuggingLab fullMode completed={progress.debugDone} onComplete={onDebugDone} />}
    {fullRun.step === "coding" && <CodingLab fullMode completed={progress.codingDone} onComplete={onCodingDone} />}
    {fullRun.step === "motion" && <MotionChallenge fullMode onComplete={onMotionDone} />}
    {fullRun.step === "grid" && <GridChallenge fullMode onComplete={onGridDone} />}
    {fullRun.step === "logic" && <LogicStart onStart={onStartLogic} />}
    {fullRun.step === "behavior" && <BehavioralLab fullMode onComplete={onBehaviorDone} />}
    {fullRun.step === "summary" && <FullSummary scores={fullRun.scores} onFinish={onFinish} />}
  </div>;
}

function FullRunStrip({ step }) {
  const names = ["Technical", "Debugging", "AI coding", "Motion", "Grid", "Logic", "Behavior"];
  const order = ["technical", "debugging", "coding", "motion", "grid", "logic", "behavior"];
  const activeIndex = Math.max(0, order.indexOf(step));
  return <div className="full-run-strip" aria-label="Full sequence progress">
    <div><span className="eyebrow">FULL SEQUENCE</span><strong>Rounds 2–5</strong></div>
    <div className="full-run-steps">{names.map((name, index) => <span className={(index < activeIndex ? "done " : "") + (index === activeIndex ? "active" : "")} key={name}><i>{index < activeIndex ? <Icon name="check" size={11} /> : index + 1}</i>{name}</span>)}</div>
  </div>;
}

function FullIntro({ onStart }) {
  return <section className="full-intro">
    <div className="full-intro-mark"><Icon name="play" size={22} /></div>
    <p className="eyebrow">PRACTICE RUN · ROUNDS 2–5</p>
    <h1>One focused run through the remaining assessment stages.</h1>
    <p>Start with 40 technical questions in 45 minutes. Continue into one debugging task, one AI-assisted coding task, and four cognitive exercises. Your progress stays in this browser.</p>
    <div className="full-run-summary">
      <div><b>40</b><span>Technical questions</span></div><div><b>1</b><span>Debugging task</span></div><div><b>1</b><span>AI coding task</span></div><div><b>4</b><span>Cognitive exercises</span></div>
    </div>
    <div className="full-intro-actions"><button className="button primary" onClick={onStart}>Begin technical module <Icon name="arrow" size={16} /></button><span>Use the live assessment's rules and controls during the real test.</span></div>
  </section>;
}

function LogicStart({ onStart }) {
  return <section className="full-intro compact-intro">
    <div className="full-intro-mark"><Icon name="grid" size={22} /></div>
    <p className="eyebrow">ROUND 5 · LOGICAL REASONING</p>
    <h1>Read the pattern, then check each conclusion.</h1>
    <p>Practise 20 original reasoning questions in a 25-minute timed section. The actual assessment may use different visual or question formats.</p>
    <div className="full-intro-actions"><button className="button primary" onClick={onStart}>Start reasoning section <Icon name="arrow" size={16} /></button></div>
  </section>;
}

function FullSummary({ scores, onFinish }) {
  return <section className="full-summary">
    <div className="result-icon"><Icon name="check" size={22} /></div>
    <p className="eyebrow">FULL PRACTICE RUN COMPLETE</p>
    <h1>You reached the end of rounds 2–5.</h1>
    <p>Review your technical and reasoning scores below. The coding and behavior labs are practice simulations and do not predict a hiring outcome.</p>
    <div className="full-summary-scores">
      <div><span>Technical module</span><strong>{scores.technical ? scores.technical.score + " / " + scores.technical.total : "Completed"}</strong></div>
      <div><span>Debugging practice</span><strong>Reviewed</strong></div>
      <div><span>AI coding practice</span><strong>Reviewed</strong></div>
      <div><span>Logical reasoning</span><strong>{scores.logic ? scores.logic.score + " / " + scores.logic.total : "Completed"}</strong></div>
      <div><span>Motion, grid, and behavior</span><strong>Completed</strong></div>
    </div>
    <button className="button primary" onClick={onFinish}>Return to dashboard <Icon name="arrow" size={15} /></button>
  </section>;
}

export default App;
