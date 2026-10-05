import { useEffect, useState } from "react";
import { debugTasks, codingTasks, behaviorPairs } from "./labs.js";
import { questions } from "./questions.js";
import { referenceCode } from "./codeSolutions.js";
import { Icon } from "./shared.jsx";

function clockText(seconds) {
  return String(Math.floor(seconds / 60)).padStart(2, "0") + ":" + String(seconds % 60).padStart(2, "0");
}

function useCountdown(seconds, resetKey = 0) {
  const [remaining, setRemaining] = useState(seconds);
  useEffect(() => {
    setRemaining(seconds);
    const timer = window.setInterval(() => setRemaining((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [seconds, resetKey]);
  return remaining;
}

export function DebuggingLab({ fullMode = false, completed = [], onComplete }) {
  const [taskIndex, setTaskIndex] = useState(() => {
    const advanced = debugTasks.filter((item) => item.difficulty === "Advanced");
    const selected = advanced[Math.floor(Math.random() * advanced.length)];
    return Math.max(0, debugTasks.findIndex((item) => item.id === selected?.id));
  });
  const [code, setCode] = useState(() => debugTasks.find((item) => item.id === debugTasks[taskIndex]?.id)?.broken || debugTasks[0].broken);
  const [hintOpen, setHintOpen] = useState(false);
  const [fixOpen, setFixOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const task = debugTasks[taskIndex];
  const timeLeft = useCountdown(20 * 60);

  useEffect(() => {
    setCode(task.broken);
    setHintOpen(false);
    setFixOpen(false);
    setNotice("");
  }, [task.id]);

  function markReviewed() {
    onComplete?.(task.id);
    if (!fullMode) setNotice("Saved as reviewed on this device. Pick another pattern when you are ready.");
  }

  function chooseRandom() {
    const choices = debugTasks.map((item, index) => ({ item, index })).filter(({ item, index }) => item.difficulty === "Advanced" && index !== taskIndex);
    if (choices.length) setTaskIndex(choices[Math.floor(Math.random() * choices.length)].index);
  }

  return (
    <div className="page-stack">
      {!fullMode && <div className="page-intro"><div><p className="eyebrow">ROUND 3 · DEBUGGING</p><h1>Find the fault. Explain the fix.</h1><p>The supplied guidelines describe one debugging task of about 20 minutes. Practise loop, string, graph, DP, and search errors in Java, C, and C++ examples.</p></div><div className="lab-time"><Icon name="clock" size={16} /><span>Practice target</span><strong>~20 min</strong></div></div>}
      <div className="debug-layout">
        <aside className="debug-task-list">
          <div className="debug-list-heading"><span className="eyebrow">PATTERN SET</span><b>{String(taskIndex + 1).padStart(2, "0")} / {debugTasks.length}</b></div>
          <button className="button outline small debug-random-button" onClick={chooseRandom}>Next hard challenge <Icon name="arrow" size={13} /></button>
          {debugTasks.map((item, index) => <button className={"debug-task-button" + (index === taskIndex ? " active" : "") + (completed.includes(item.id) ? " done" : "")} key={item.id} onClick={() => setTaskIndex(index)}>
            <span className="debug-task-state">{completed.includes(item.id) ? <Icon name="check" size={13} /> : String(index + 1).padStart(2, "0")}</span><span><strong>{item.title}</strong><small>{item.language} · {item.pattern}</small></span>
          </button>)}
          <div className="debug-pattern-note"><Icon name="shield" size={16} /><span>This practice editor does not compile code. Use the sample and reference fix to check your reasoning.</span></div>
        </aside>
        <div className="debug-main">
          {fullMode && <div className="full-lab-header"><span className="eyebrow">ROUND 3 · DEBUGGING ASSESSMENT</span><span className="timer-chip"><Icon name="clock" size={15} />{clockText(timeLeft)}</span></div>}
          <div className="debug-columns">
            <section className="debug-problem">
              <div className="problem-topline"><span className="language-pill">{task.language}</span><span>{task.pattern}</span></div>
              <h2>{task.title}</h2>
              <p>{task.prompt}</p>
              <div className="sample-box"><small>EXAMPLE</small><code>{task.sample}</code></div>
              <div className="debug-steps"><strong>Before editing</strong><ol><li>Read the expected behavior.</li><li>Trace the sample by hand.</li><li>Check boundary cases after the fix.</li></ol></div>
              <div className="debug-tools">
                <button className="button outline small" onClick={() => setHintOpen((value) => !value)}>{hintOpen ? "Hide hint" : "Show hint"} <Icon name="chevron" size={14} /></button>
                {hintOpen && <p className="hint-box">{task.hint}</p>}
              </div>
            </section>
            <section className="code-workspace">
              <div className="code-workspace-head"><div><span className="live-dot" />CODE WORKSPACE</div><span>Read and edit</span></div>
              <label className="visually-hidden" htmlFor="debug-code">Edit the debugging practice code</label>
              <textarea id="debug-code" className="code-editor" spellCheck="false" value={code} onChange={(event) => setCode(event.target.value)} />
              <div className="code-workspace-actions">
                <button className="button quiet small" onClick={() => { setCode(task.broken); setFixOpen(false); }}>Reset snippet</button>
                <button className="button primary small" onClick={() => { setFixOpen((value) => !value); setNotice(""); }}>{fixOpen ? "Hide reference fix" : "Compare with fix"} <Icon name="arrow" size={14} /></button>
              </div>
              {fixOpen && <div className="fix-panel"><strong>Reference fix</strong><p>{task.fix}</p><span>After the correction, test:</span><ul>{task.checks.map((check) => <li key={check}>{check}</li>)}</ul></div>}
            </section>
          </div>
          <div className="debug-footer">
            <span>{notice || (completed.includes(task.id) ? "This pattern is marked as reviewed." : "Review the fix, then mark this pattern as practised.")}</span>
            <button className="button dark" onClick={markReviewed}>{fullMode ? "Continue to AI coding" : "Mark as reviewed"} <Icon name="arrow" size={15} /></button>
          </div>
          {fullMode && <p className="test-disclaimer">Practice simulation. The real assessment may provide a different task and code editor.</p>}
        </div>
      </div>
    </div>
  );
}

function makePromptTemplate(task) {
  return "Act as a coding assistant in a timed assessment. Do not write code first.\n\nTask: " + task.statement + "\n\nInput: " + task.input + "\nOutput: " + task.output + "\nConstraints: " + task.constraints + "\n\nFirst restate the contract and identify ambiguity. Then give an algorithm, its invariant or correctness argument, time and space complexity, and edge tests. Wait for me to confirm the plan before writing " + (task.language || "Java or C++") + " code.";
}

const promptChecks = [
  ["task goal", /solve|find|return|count|design|given|transform|maintain|order/],
  ["input and output", /input|output|return|result|array|string|graph|query/],
  ["constraints and complexity", /constraint|complexity|o[(]|n <=|up to|non-negative|distinct/],
  ["language or interface", /java|c\+\+|method|class|function|signature/],
  ["edge cases", /edge|empty|duplicate|unreachable|single|negative|absent|cycle/],
  ["reasoning before code", /explain|approach|invariant|test|prove|review/],
];

function promptScore(message) {
  const lower = message.toLowerCase();
  return promptChecks.filter(([, pattern]) => pattern.test(lower)).length;
}

function coachReply(action, message, task, code) {
  if (action === "hint") return "Progressive hint: " + task.hint + "\n\nCheckpoint: state the invariant your data structure must preserve during each iteration.";
  if (action === "plan") return "Approach, without code:\n" + task.plan + "\n\nWhy it works: " + (task.correctness || task.keyIdea || "Preserve the task contract at every step.") + "\n\nComplexity target: " + (task.complexity || "Derive this from the input limits and operations.") + ".";
  if (action === "tests") return "Test this scenario with:\n• " + task.tests.join("\n• ") + "\n\nPredict each output before running the code. Include a boundary case and a case that would break a tempting but incorrect approach.";
  if (action === "clarify") return "Task contract:\n• Input: " + task.input + "\n• Output: " + task.output + "\n• Constraints: " + task.constraints + "\n\nConfirm assumptions about duplicates, empty input, missing answers, cycles, and numeric overflow before choosing an algorithm.";
  if (action === "complexity") return "Complexity target:\n" + (task.complexity || "Count the operations as the input grows, including the data structure costs.") + "\n\nCheck this against the largest allowed input, not just the example.";
  if (action === "why") return "Correctness check:\n" + (task.correctness || task.keyIdea || task.plan) + "\n\nTry to state the invariant in one sentence, then use it to explain why the final state is the required answer.";
  if (action === "solution") return "Java reference for study. Read it, explain each step, and test the listed edge cases before using the idea:\n\n" + task.solution + "\n\nA reference answer is a starting point. Check it against the exact problem statement.";
  if (action === "code") {
    if (!code.trim()) return "Paste your draft in the Code draft tab first. I cannot compile arbitrary code in this offline practice lab, but I can give you a review checklist for the selected scenario.";
    const lowerCode = code.toLowerCase();
    const checks = [
      ["a return path for the required output", /return|yield/],
      ["a boundary check where needed", /empty|null|== 0|< 0|length/],
      ["the main structure or state", /queue|stack|map|set|heap|tree|graph|visited|seen|dp|prefix|bit|node|dist|indegree|left|right/],
      ["an explicit decision or transition", /if|else|while|for|Math|min[(]|max[(]/],
    ];
    const present = checks.filter(([, pattern]) => pattern.test(lowerCode)).map(([label]) => label);
    const missing = checks.filter(([, pattern]) => !pattern.test(lowerCode)).map(([label]) => label);
    return "Draft review (static signals only): " + present.length + "/4 detected.\n" +
      (present.length ? "Present: " + present.join("; ") + ".\n" : "") +
      (missing.length ? "Review: " + missing.join("; ") + ".\n" : "The basic signals are present; this does not prove correctness.\n") +
      "Test: " + task.tests.join("; ") + ".\n\nThis coach cannot execute or compile your draft. Compare it with the contract and complexity target (" + (task.complexity || "derive the bound from your operations") + "), then run it in a real compiler.";
  }
  const lower = message.toLowerCase();
  const isShortQuestion = message.trim().length < 160;
  if (isShortQuestion && /test|edge case|example|boundary/.test(lower)) return coachReply("tests", message, task, code);
  if (isShortQuestion && /complex|big o|time cost|space cost/.test(lower)) return coachReply("complexity", message, task, code);
  if (isShortQuestion && /why|prove|correctness|invariant/.test(lower)) return coachReply("why", message, task, code);
  if (isShortQuestion && /hint|clue/.test(lower)) return coachReply("hint", message, task, code);
  if (isShortQuestion && /approach|plan|algorithm|data structure/.test(lower)) return coachReply("plan", message, task, code);
  if (isShortQuestion && /review|check my code|debug/.test(lower)) return coachReply("code", message, task, code);
  if (isShortQuestion && /clarif|input|output|constraint/.test(lower)) return coachReply("clarify", message, task, code);
  const missing = promptChecks.filter(([, pattern]) => !pattern.test(lower)).map(([label]) => label);
  const score = promptChecks.length - missing.length;
  if (message.trim().length < 45 || missing.length) {
    return "Prompt review: " + score + "/" + promptChecks.length + " useful elements detected.\n" +
      (missing.length ? "Add: " + missing.join(", ") + ".\n" : "") +
      "For this scenario, make the key condition explicit: " + (task.keyIdea || task.hint) + "\n\nThen request an approach, an invariant, complexity analysis, and tests before asking for code.";
  }
  return "Prompt review: " + score + "/" + promptChecks.length + " useful elements detected. Your prompt includes a clear contract and asks for reasoning before code.\n\nFor this scenario, verify the algorithm and complexity target: " + (task.complexity || task.level) + ".\n\nDo not accept generated code until it passes: " + task.tests.join("; ") + ".";
}

export function CodingLab({ fullMode = false, completed = [], onComplete }) {
  const [taskId, setTaskId] = useState(() => {
    const advanced = codingTasks.filter((item) => item.difficulty === "Advanced");
    return advanced[Math.floor(Math.random() * advanced.length)].id;
  });
  const [prompt, setPrompt] = useState("");
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("java");
  const [planReviewed, setPlanReviewed] = useState(false);
  const [codeGenerated, setCodeGenerated] = useState(false);
  const [tab, setTab] = useState("assistant");
  const [messages, setMessages] = useState([{ role: "bot", text: "I’m the guided practice coach for this coding task. First clarify the contract or explain your approach. After that, generate a Java or C++ reference, review your draft, and check the problem's test cases. I do not run a live model or compile code." }]);
  const [editorLanguage, setEditorLanguage] = useState("java");
  const [notice, setNotice] = useState("");
  const task = codingTasks.find((item) => item.id === taskId) || codingTasks[0];

  useEffect(() => {
    setPrompt("");
    setCode("");
    setNotice("");
    setEditorLanguage("java");
    setPlanReviewed(false);
    setCodeGenerated(false);
    setTab("assistant");
    setMessages([{ role: "bot", text: "New scenario loaded. First restate the goal and output contract. I will review your prompt before explaining an approach; ask for code only after you can defend the plan." }]);
  }, [taskId]);

  function send(action, text) {
    const userText = text || (action === "hint" ? "Give me a hint." : action === "plan" ? "Help me plan the solution." : action === "tests" ? "Give me edge case tests." : action === "clarify" ? "Clarify the input, output, and constraints." : action === "complexity" ? "Explain time and space complexity." : action === "why" ? "Explain why the approach is correct." : action === "solution" ? "Show a Java reference solution." : action === "code" ? "Review my code." : prompt.trim());
    if (action === "prompt" && !userText) return;
    const reply = coachReply(action, userText, task, code);
    setMessages((old) => [...old, { role: "user", text: userText }, { role: "bot", text: reply }]);
    if (action === "plan" || (action === "prompt" && promptScore(userText) >= 5)) setPlanReviewed(true);
    if (action === "prompt") setPrompt("");
  }

  function useTemplate() {
    setPrompt(makePromptTemplate(task));
    setTab("assistant");
    setNotice("Structured prompt added. Review it, then send it to the practice coach.");
  }

  function markDone() {
    onComplete?.(task.id);
    if (!fullMode) setNotice("This coding scenario is marked as practised on this device.");
  }

  function generateReference() {
    if (!planReviewed) return;
    const codeText = referenceCode(task, language);
    setCode(codeText);
    setEditorLanguage(language);
    setCodeGenerated(true);
    setTab("code");
    setMessages((old) => [...old, { role: "bot", text: `Reference code is ready in ${language === "cpp" ? "C++" : "Java"}. Read through it, then test the examples and edge cases shown with this problem. I cannot compile or execute your draft here.` }]);
  }

  return (
    <div className="page-stack">
      {!fullMode && <div className="page-intro"><div><p className="eyebrow">ROUND 4 · AI-ASSISTED CODING</p><h1>Understand. Explain your plan. Generate code.</h1><p>Follow the assessment flow: clarify the task, give a structured approach, then inspect Java or C++ reference code and test the cases.</p></div><div className="lab-time"><Icon name="bot" size={17} /><span>Practice coach</span><strong>Guided mode</strong></div></div>}
      <div className="coding-toolbar">
        <label htmlFor="coding-task-select">Practice task</label>
        <select id="coding-task-select" value={taskId} onChange={(event) => setTaskId(event.target.value)}>{codingTasks.map((item) => <option key={item.id} value={item.id}>{item.title} · {item.difficulty} · {item.level}</option>)}</select>
        <button className="button outline small" onClick={() => { const advanced = codingTasks.filter((item) => item.difficulty === "Advanced" && item.id !== taskId); setTaskId(advanced[Math.floor(Math.random() * advanced.length)].id); }}>Next hard task <Icon name="arrow" size={13} /></button>
        <span className="offline-label"><span className="live-dot" />Local simulation</span>
      </div>
      {fullMode && <div className="full-lab-header"><span className="eyebrow">ROUND 4 · AI-ASSISTED CODING</span><span className="task-counter">{codingTasks.findIndex((item) => item.id === task.id) + 1} / {codingTasks.length} scenarios</span></div>}
      <div className="ai-workspace">
        <section className="coding-problem-pane">
          <div className="problem-topline"><span className="language-pill">{language === "cpp" ? "C++" : "JAVA"}</span><span>{task.level}</span></div>
          <h2>{task.title}</h2>
          <p className="coding-statement">{task.statement}</p>
          <div className="contract-list">
            <div><b>Input</b><p>{task.input}</p></div>
            <div><b>Output</b><p>{task.output}</p></div>
            <div><b>Constraints</b><p>{task.constraints}</p></div>
            <div><b>Examples</b><pre>{task.examples}</pre></div>
          </div>
          <div className="scaffold-note"><Icon name="check" size={15} /><span>Explain your plan before asking for code.</span></div>
        </section>
        <section className="ai-panel">
          <div className="ai-panel-head">
            <div className="bot-avatar"><Icon name="bot" size={17} /></div><div><strong>Practice assistant</strong><span>Structured assessment coach</span></div>
            <div className="ai-panel-tabs" role="tablist"><button role="tab" aria-selected={tab === "assistant"} className={tab === "assistant" ? "selected" : ""} onClick={() => setTab("assistant")}>Assistant</button><button role="tab" aria-selected={tab === "code"} className={tab === "code" ? "selected" : ""} onClick={() => setTab("code")}>Code draft</button></div>
          </div>
          {tab === "assistant" ? <>
            <div className="chat-transcript" aria-live="polite">{messages.map((message, index) => <div className={"chat-message " + message.role} key={index}><span className="message-label">{message.role === "bot" ? "COACH" : "YOU"}</span><p>{message.text}</p></div>)}</div>
            <div className="chat-shortcuts">
              <button onClick={() => send("hint")}>Ask for a hint</button>
              <button onClick={() => send("clarify")}>Clarify task</button>
              <button onClick={() => send("plan")}>Algorithm + invariant</button>
              <button onClick={() => send("tests")}>Generate test ideas</button>
              <button onClick={() => send("complexity")}>Check complexity</button>
              <button onClick={() => { setTab("code"); }}>Review my code</button>
            </div>
            <div className="code-generation-step">
              <div><strong>Step 2 · Generate a reference</strong><span>{planReviewed ? "Plan reviewed. Choose a language to reveal the reference code." : "Send a complete prompt or request the algorithm and invariant first."}</span></div>
              <div className="code-generation-controls">
                <label className="visually-hidden" htmlFor="reference-language">Reference language</label>
                <select id="reference-language" value={language} onChange={(event) => setLanguage(event.target.value)}><option value="java">Java</option><option value="cpp">C++</option></select>
                <button className="button primary small" disabled={!planReviewed} onClick={generateReference}>Generate {language === "cpp" ? "C++" : "Java"} code <Icon name="arrow" size={14} /></button>
              </div>
            </div>
            <form className="chat-composer" onSubmit={(event) => { event.preventDefault(); send("prompt"); }}>
              <label className="visually-hidden" htmlFor="prompt-entry">Message the practice assistant</label>
              <textarea id="prompt-entry" value={prompt} onChange={(event) => setPrompt(event.target.value)} placeholder="Write a structured prompt for this task..." rows="3" />
              <div><button type="button" className="composer-template" onClick={useTemplate}>Use prompt template</button><button type="submit" className="button primary small" disabled={!prompt.trim()}>Send prompt <Icon name="arrow" size={14} /></button></div>
            </form>
          </> : <div className="coding-editor-view">
            <div className="editor-instructions"><span>{codeGenerated ? `${editorLanguage === "cpp" ? "C++" : "JAVA"} REFERENCE / DRAFT` : `${editorLanguage === "cpp" ? "C++" : "JAVA"} DRAFT`}</span><span>Editable · not compiled</span></div>
            <label className="visually-hidden" htmlFor="coding-code">Write your code draft</label>
            <textarea id="coding-code" className="code-editor ai-code-editor" spellCheck="false" value={code} onChange={(event) => { setCode(event.target.value); setCodeGenerated(false); setEditorLanguage(language); }} placeholder={editorLanguage === "cpp" ? "// Write your C++ solution here\n" : "// Write your Java solution here\n"} />
            <div className="editor-action-row"><span>Draft review is static; compile and run it in an authorized assessment sandbox.</span><div className="editor-action-buttons"><button className="button quiet small" onClick={generateReference} disabled={!planReviewed}>Generate reference</button><button className="button outline small" onClick={() => { send("code"); setTab("assistant"); }}>Review draft</button></div></div>
            <div className="generated-test-cases"><strong>Check these cases</strong><ul>{task.tests.map((test) => <li key={test}>{test}</li>)}</ul><p>Compare actual outputs in a compiler. This practice coach does not report a pass/fail result for arbitrary code.</p></div>
          </div>}
          {notice && <div className="lab-notice">{notice}</div>}
        </section>
      </div>
      <div className="coding-review-strip"><div><p className="eyebrow">FINAL CHECK</p><span>Test examples, boundaries, and the required complexity. Do not submit code you cannot explain.</span></div><button className="button dark" onClick={markDone}>{fullMode ? "Continue to cognitive round" : completed.includes(task.id) ? "Practised" : "Mark scenario complete"} <Icon name="arrow" size={15} /></button></div>
      <div className="source-note"><Icon name="shield" size={17} /><span>This local practice coach uses task-specific rubrics and curated reference solutions. It does not call a live AI model or compile arbitrary code; use your authorized assessment sandbox to verify a draft.</span></div>
    </div>
  );
}

export function CognitiveHub({ completed = [], onComplete, startLogic }) {
  const [active, setActive] = useState("motion");
  const tabs = [
    ["motion", "Motion challenge", "06 MIN"],
    ["grid", "Grid challenge", "12 MIN"],
    ["logic", "Logical reasoning", "~25 MIN"],
    ["behavior", "Behavioral module", "25 MIN"],
  ];
  return (
    <div className="page-stack">
      <div className="page-intro"><div><p className="eyebrow">ROUND 5 · COGNITIVE</p><h1>Practise a different kind of focus.</h1><p>The supplied framework separates planning, working memory, logical reasoning, and a behavioral questionnaire.</p></div><div className="lab-time"><Icon name="clock" size={16} /><span>Reference timings</span><strong>~68 min</strong></div></div>
      <div className="cognitive-tabs" role="tablist" aria-label="Cognitive exercises">{tabs.map(([id, label, time]) => <button key={id} role="tab" aria-selected={active === id} className={active === id ? "cognitive-tab active" : "cognitive-tab"} onClick={() => setActive(id)}><span>{label}</span><small>{completed.includes(id) ? "Completed" : time}</small></button>)}</div>
      {active === "motion" && <MotionChallenge onComplete={() => onComplete?.("motion")} />}
      {active === "grid" && <GridChallenge onComplete={() => onComplete?.("grid")} />}
      {active === "logic" && <LogicalDrill onStart={startLogic} completed={completed.includes("logic")} />}
      {active === "behavior" && <BehavioralLab onComplete={() => onComplete?.("behavior")} completed={completed.includes("behavior")} />}
      <p className="test-disclaimer">These are practice exercises inspired by the module names in your supplied framework. They do not reproduce the live games or assess a personality.</p>
    </div>
  );
}

function LogicalDrill({ onStart, completed }) {
  const count = questions.filter((item) => item.groupId === "logical").length;
  return <section className="logic-panel">
    <div className="logic-symbol"><Icon name="target" size={26} /></div>
    <div><p className="eyebrow">LOGICAL REASONING</p><h2>Work through a timed set.</h2><p>The bank contains {count} questions across patterns, deduction, directions, ordering, and quantitative reasoning. Each 25-minute run draws a fresh set of 20.</p><ul><li>Set aside about 25 minutes.</li><li>Read every condition before choosing a conclusion.</li><li>Review explanations after you submit.</li></ul></div>
    <button className="button primary" onClick={onStart}>{completed ? "Practise again" : "Start 20 questions"} <Icon name="arrow" size={15} /></button>
  </section>;
}

const motionScenarios = [
  { start: 20, goal: 4, walls: [6, 8, 13, 18] },
  { start: 22, goal: 2, walls: [7, 11, 13, 17] },
  { start: 24, goal: 0, walls: [6, 8, 11, 13, 16, 18] },
  { start: 15, goal: 9, walls: [7, 11, 12, 13, 17] },
  { start: 10, goal: 14, walls: [11, 13, 16, 18] },
  { start: 4, goal: 20, walls: [7, 8, 11, 13, 16] },
];

function shuffleRoutes(values) {
  const result = [...values];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function shortestRouteLength(scenario) {
  const distance = Array(25).fill(-1);
  const queue = [scenario.start];
  distance[scenario.start] = 0;
  for (let index = 0; index < queue.length; index++) {
    const current = queue[index];
    if (current === scenario.goal) return distance[current];
    const row = Math.floor(current / 5), col = current % 5;
    for (const [dr, dc] of [[-1,0],[1,0],[0,-1],[0,1]]) {
      const r = row + dr, c = col + dc;
      if (r < 0 || c < 0 || r >= 5 || c >= 5) continue;
      const next = r * 5 + c;
      if (scenario.walls.includes(next) || distance[next] !== -1) continue;
      distance[next] = distance[current] + 1;
      queue.push(next);
    }
  }
  return null;
}

export function MotionChallenge({ fullMode = false, onComplete }) {
  const [routes, setRoutes] = useState(() => shuffleRoutes(motionScenarios));
  const [routeIndex, setRouteIndex] = useState(0);
  const scenario = routes[routeIndex] || routes[0];
  const [position, setPosition] = useState(scenario.start);
  const [moves, setMoves] = useState(0);
  const [finished, setFinished] = useState(false);
  const [routeSolved, setRouteSolved] = useState(false);
  const [expired, setExpired] = useState(false);
  const [timerVersion, setTimerVersion] = useState(0);
  const timeLeft = useCountdown(6 * 60, timerVersion);
  const shortest = shortestRouteLength(scenario);

  useEffect(() => {
    setPosition(scenario.start);
    setMoves(0);
    setRouteSolved(false);
  }, [scenario]);

  useEffect(() => {
    if (timeLeft === 0 && !finished) setExpired(true);
  }, [timeLeft, finished]);

  function move(direction) {
    if (finished || routeSolved || expired) return;
    const row = Math.floor(position / 5);
    const col = position % 5;
    const nextRow = row + (direction === "up" ? -1 : direction === "down" ? 1 : 0);
    const nextCol = col + (direction === "left" ? -1 : direction === "right" ? 1 : 0);
    if (nextRow < 0 || nextRow > 4 || nextCol < 0 || nextCol > 4) return;
    const next = nextRow * 5 + nextCol;
    if (scenario.walls.includes(next)) return;
    setPosition(next);
    setMoves((count) => count + 1);
    if (next === scenario.goal) {
      setRouteSolved(true);
      if (routeIndex === routes.length - 1) {
        setFinished(true);
        if (!fullMode) onComplete?.();
      }
    }
  }

  function handleBoardKey(event) {
    const directions = { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right" };
    if (directions[event.key]) {
      event.preventDefault();
      move(directions[event.key]);
    }
  }

  function reset() {
    setRoutes(shuffleRoutes(motionScenarios));
    setRouteIndex(0);
    setPosition(routes[0].start);
    setMoves(0);
    setFinished(false);
    setRouteSolved(false);
    setExpired(false);
    setTimerVersion((value) => value + 1);
  }

  function nextRoute() {
    if (routeIndex < routes.length - 1) setRouteIndex((value) => value + 1);
  }

  return <section className={"cognitive-play-panel motion-panel" + (fullMode ? " full-play-panel" : "")}>
    <div className="play-panel-heading"><div><p className="eyebrow">MOTION CHALLENGE · ROUTE PLANNING</p><h2>Plan, navigate, and conserve moves.</h2><p>Clear six randomized 5×5 routes. Blocked tiles stay fixed for each route; use the arrow keys or controls and compare your route with the shortest path.</p></div><div className={"timer-box compact" + (timeLeft < 60 ? " warning" : "")}><Icon name="clock" size={17} /><div><small>6 MIN TOTAL</small><strong>{clockText(timeLeft)}</strong></div></div></div>
    <div className="motion-content">
      <div className="motion-board" tabIndex="0" onKeyDown={handleBoardKey} aria-label="Five by five motion challenge board. Use arrow keys to move.">
        {Array.from({ length: 25 }, (_, index) => <div key={index} className={"motion-cell" + (scenario.walls.includes(index) ? " blocked" : "") + (position === index ? " player" : "") + (scenario.goal === index ? " goal" : "") + (scenario.start === index ? " start-cell" : "")}>
          {scenario.walls.includes(index) ? <span className="block-mark" /> : position === index ? <span className="player-mark" aria-label="Current position" /> : scenario.goal === index ? <span className="goal-mark" aria-label="Goal" /> : scenario.start === index ? <span className="start-mark" aria-label="Start" /> : null}
        </div>)}
      </div>
      <div className="motion-controls">
        <div className="motion-status" aria-live="polite"><span className="eyebrow">ROUTE {routeIndex + 1} OF {routes.length} · SHORTEST {shortest} MOVES</span><strong>{finished ? "All routes complete" : routeSolved ? "Goal reached" : expired ? "Time expired" : moves + " moves"}</strong><p>{finished ? "You cleared all six routes in " + clockText(6 * 60 - timeLeft) + "." : routeSolved ? "You used " + moves + " moves. Shortest route: " + shortest + "." : expired ? "The six-minute practice window ended. Reset to try again." : "Use the arrows or your keyboard. Blocked tiles cannot be crossed."}</p></div>
        <div className="arrow-pad" aria-label="Move player">
          <button disabled={finished || routeSolved || expired} aria-label="Move up" onClick={() => move("up")}><span className="arrow-up" /></button>
          <button disabled={finished || routeSolved || expired} aria-label="Move left" onClick={() => move("left")}><span className="arrow-left" /></button>
          <button disabled={finished || routeSolved || expired} aria-label="Move down" onClick={() => move("down")}><span className="arrow-down" /></button>
          <button disabled={finished || routeSolved || expired} aria-label="Move right" onClick={() => move("right")}><span className="arrow-right" /></button>
        </div>
        {routeSolved && !finished && <button className="button primary small" onClick={nextRoute}>Next route <Icon name="arrow" size={14} /></button>}
        {(finished || expired) && <button className="button outline small" onClick={reset}>Try again</button>}
        {finished && fullMode && <button className="button primary small" onClick={onComplete}>Continue to grid challenge <Icon name="arrow" size={14} /></button>}
      </div>
    </div>
    <div className="motion-legend"><span><i className="legend-start" />Start</span><span><i className="legend-player" />You</span><span><i className="legend-goal" />Goal</span><span><i className="legend-wall" />Blocked</span></div>
  </section>;
}

export function GridChallenge({ fullMode = false, onComplete }) {
  const [round, setRound] = useState(1);
  const [target, setTarget] = useState(() => makePattern(1));
  const [flashCell, setFlashCell] = useState(null);
  const [replays, setReplays] = useState(1);
  const [phase, setPhase] = useState("ready");
  const [selected, setSelected] = useState([]);
  const [expired, setExpired] = useState(false);
  const [timerVersion, setTimerVersion] = useState(0);
  const timeLeft = useCountdown(12 * 60, timerVersion);

  useEffect(() => {
    if (phase !== "show") return undefined;
    let timer;
    let index = 0;
    const playNext = () => {
      if (index >= target.length) {
        setFlashCell(null);
        setPhase("answer");
        return;
      }
      setFlashCell(target[index]);
      timer = window.setTimeout(() => {
        setFlashCell(null);
        timer = window.setTimeout(() => { index += 1; playNext(); }, 550);
      }, 1100);
    };
    timer = window.setTimeout(playNext, 250);
    return () => window.clearTimeout(timer);
  }, [phase, target]);

  useEffect(() => {
    if (timeLeft === 0 && phase !== "done") setExpired(true);
  }, [timeLeft, phase]);

  function begin() {
    if (expired) return;
    setSelected([]);
    setFlashCell(null);
    setPhase("show");
  }

  function replayPattern() {
    if (phase !== "answer" || replays < 1) return;
    setReplays(0);
    setSelected([]);
    setFlashCell(null);
    setPhase("show");
  }

  function pickCell(index) {
    if (phase !== "answer" || expired) return;
    const next = [...selected, index];
    setSelected(next);
    if (index !== target[selected.length]) {
      setPhase("miss");
      return;
    }
    if (next.length === target.length) {
      if (round >= 6) {
        setPhase("done");
        if (!fullMode) onComplete?.();
      } else {
        setPhase("success");
      }
    }
  }

  function nextRound() {
    const next = round + 1;
    setRound(next);
    setTarget(makePattern(next));
    setSelected([]);
    setReplays(1);
    setPhase("ready");
  }

  function retry() {
    setSelected([]);
    setReplays(1);
    setPhase("ready");
  }

  function resetChallenge() {
    setRound(1);
    setTarget(makePattern(1));
    setSelected([]);
    setFlashCell(null);
    setReplays(1);
    setPhase("ready");
    setExpired(false);
    setTimerVersion((value) => value + 1);
  }

  return <section className={"cognitive-play-panel grid-panel" + (fullMode ? " full-play-panel" : "")}>
    <div className="play-panel-heading"><div><p className="eyebrow">GRID CHALLENGE</p><h2>Remember the sequence.</h2><p>One cell lights at a time for 1.1 seconds, with a pause between cells. Repeat the sequence in order; each round adds one cell.</p></div><div className={"timer-box compact" + (timeLeft < 60 ? " warning" : "")}><Icon name="clock" size={17} /><div><small>TIME</small><strong>{clockText(timeLeft)}</strong></div></div></div>
    <div className="grid-game-layout">
      <div className={"memory-grid" + (phase === "show" ? " reveal" : "")} aria-label="Memory grid">
        {Array.from({ length: 25 }, (_, index) => {
          const lit = phase === "show" && flashCell === index;
          const chosen = selected.includes(index);
          return <button type="button" key={index} disabled={phase !== "answer" || expired} aria-label={"Cell " + (index + 1) + (lit ? ", shown in pattern" : "")} className={"memory-cell" + (lit ? " lit" : "") + (chosen ? " chosen" : "")} onClick={() => pickCell(index)}><span /></button>;
        })}
      </div>
      <div className="memory-status" aria-live="polite">
        <span className="eyebrow">ROUND {Math.min(round, 6)} OF 6 · {target.length} CELLS</span>
        <h3>{phase === "ready" ? "Ready to begin?" : phase === "show" ? "Watch the pattern" : phase === "answer" ? "Repeat the pattern" : phase === "success" ? "Pattern correct" : phase === "miss" ? "That sequence changed" : phase === "done" ? "Challenge complete" : "Time expired"}</h3>
        <p>{phase === "ready" ? "The sequence will play one cell at a time. You may replay it once if you need another look." : phase === "show" ? "Watch each highlighted cell, then wait for the input grid." : phase === "answer" ? "Select " + (target.length - selected.length) + " more cell" + (target.length - selected.length === 1 ? "" : "s") + " in the same order." : phase === "success" ? "You remembered every position in order." : phase === "miss" ? "Take a breath, then try the same round again." : phase === "done" ? "You finished all six rounds." : "Reset the challenge when you are ready."}</p>
        <div className="memory-progress"><span style={{ width: Math.round(selected.length / target.length * 100) + "%" }} /></div>
        {phase === "ready" && <button className="button primary" onClick={begin}>Show pattern <Icon name="arrow" size={15} /></button>}
        {phase === "answer" && replays > 0 && <button className="button outline small" onClick={replayPattern}>Replay once</button>}
        {phase === "success" && <button className="button primary" onClick={nextRound}>Next pattern <Icon name="arrow" size={15} /></button>}
        {phase === "miss" && <button className="button outline" onClick={retry}>Retry this round</button>}
        {phase === "done" && fullMode && <button className="button primary" onClick={onComplete}>Continue to reasoning <Icon name="arrow" size={15} /></button>}
        {expired && phase !== "done" && <button className="button outline" onClick={resetChallenge}>Reset exercise</button>}
      </div>
    </div>
  </section>;
}

function makePattern(round) {
  const values = Array.from({ length: 25 }, (_, index) => index);
  for (let i = values.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [values[i], values[j]] = [values[j], values[i]];
  }
  return values.slice(0, Math.min(2 + round, 8));
}

export function BehavioralLab({ fullMode = false, onComplete, completed = false }) {
  const [answers, setAnswers] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("exceller_behavior_draft") || "{}");
      return saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
    }
    catch { return {}; }
  });
  const [submitted, setSubmitted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [expired, setExpired] = useState(false);
  const timeLeft = useCountdown(25 * 60);
  const answered = Object.keys(answers).length;
  const pair = behaviorPairs[current];
  useEffect(() => {
    try { localStorage.setItem("exceller_behavior_draft", JSON.stringify(answers)); }
    catch { /* The exercise remains usable when browser storage is unavailable. */ }
  }, [answers]);
  useEffect(() => {
    if (timeLeft === 0 && !submitted) setExpired(true);
  }, [timeLeft, submitted]);
  function submit() {
    setSubmitted(true);
    onComplete?.();
  }
  return <section className={"behavior-panel" + (fullMode ? " full-behavior" : "")}>
    <div className="behavior-heading"><div><p className="eyebrow">BEHAVIORAL MODULE · PRACTICE</p><h2>Choose the statement that fits you better.</h2><p>There are no right answers. Respond consistently and honestly, based on how you usually work.</p></div><div className={"timer-box compact" + (timeLeft < 120 ? " warning" : "")}><Icon name="clock" size={17} /><div><small>TIME</small><strong>{clockText(timeLeft)}</strong></div></div></div>
    <div className="behavior-progress"><span><i style={{ width: Math.round(answered / behaviorPairs.length * 100) + "%" }} /></span><small>{answered} of {behaviorPairs.length} answered</small></div>
    <div className="behavior-list">
      <fieldset className="behavior-pair" key={current}>
        <legend><span>{String(current + 1).padStart(2, "0")}</span> Which is more like your usual approach?</legend>
        <div className="behavior-statements"><p>{pair[0]}</p><p>{pair[1]}</p></div>
        <div className="behavior-scale" role="radiogroup" aria-label={"Choose which statement fits you better for pair " + (current + 1)}>
          {["Much more like the first", "Somewhat like the first", "Somewhat like the second", "Much more like the second"].map((label, option) => <label key={label} className={answers[current] === option ? "selected" : ""}><input type="radio" name={"behavior-" + current} checked={answers[current] === option} disabled={submitted || expired} onChange={() => setAnswers((old) => ({ ...old, [current]: option }))} /><span className="radio-dot" /><span>{label}</span></label>)}
        </div>
      </fieldset>
      <div className="behavior-navigation"><button className="button outline small" disabled={current === 0} onClick={() => setCurrent((value) => value - 1)}>Previous</button><span>Statement {current + 1} of {behaviorPairs.length}</span><button className="button outline small" disabled={current === behaviorPairs.length - 1 || answers[current] === undefined} onClick={() => setCurrent((value) => value + 1)}>Next</button></div>
    </div>
    <div className="behavior-footer"><span>{submitted || completed ? "Completed. Your responses are not scored as right or wrong." : expired ? "Practice time ended. You can finish this reflection with the answers already selected." : "This practice reflection does not predict a hiring outcome."}</span><button className="button primary" disabled={submitted || (!expired && answered < behaviorPairs.length)} onClick={submit}>{submitted || completed ? "Completed" : fullMode ? "Complete full sequence" : "Finish reflection"} <Icon name="check" size={15} /></button></div>
  </section>;
}
