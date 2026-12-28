const $ = (id) => document.getElementById(id);
const base = problems.length;
// Append to keep older numeric draft and progress keys stable.
const firstSourced = base + interviews.length;
problems.push(...interviews, ...sourcedMocks);
let index = Number(localStorage.getItem("current-pad") ?? firstSourced),
  session = false,
  end = 0,
  events = [],
  worker = null,
  codeEditor,
  runTimer,
  testing = false;
if (!problems[index]) index = base;
const key = (i) => "practicepad-python-code-" + i,
  stageKey = (i) => "practicepad-stage-" + i;
const stage = () =>
  Math.min(
    3,
    Math.max(0, parseInt(localStorage.getItem(stageKey(index))) || 0),
  );
const visible = () => Math.min(stage() + 1, 3);
const call = (p, c) => p.fn + "(" + c.args.map(pyRepr).join(", ") + ")";
function example(p, c) {
  const pre = document.createElement("pre");
  pre.textContent = call(p, c) + "\n\n# Expected\n" + pyRepr(c.expected);
  return pre;
}
function renderStages() {
  const p = problems[index],
    root = $("content"),
    n = stage();
  $("progress").textContent = n + " / 3 passed";
  $("prompt").classList.toggle("active", !testing);
  $("examples").classList.toggle("active", testing);
  root.innerHTML =
    '<div class="meta">' +
    (index >= base ? "Mock interview" : "Warmup") +
    "　·　" +
    p.difficulty +
    "</div><h1>" +
    p.title +
    "</h1>";
  if (!testing) {
    root.insertAdjacentHTML(
      "beforeend",
      "<p>" +
        p.description +
        "</p><code>" +
        p.starter.split("\n")[0].slice(4, -1) +
        "</code><p>Leave all inputs unchanged.</p>",
    );
  }
  p.milestones.forEach(([title, desc], i) => {
    if (i >= visible()) {
      if (!testing)
        root.insertAdjacentHTML(
          "beforeend",
          '<div class="locked">Milestone ' +
            (i + 1) +
            "　·　Locked <span></span></div>",
        );
      return;
    }
    const box = document.createElement("details");
    box.open = testing || i === visible() - 1;
    box.innerHTML =
      "<summary><b>" + (i < n ? "✓" : i + 1) + "</b>" + title + "</summary>";
    const para = document.createElement("p");
    para.textContent = desc;
    box.append(para);
    const cases = p.test_groups[i];
    if (testing)
      cases.forEach((c, j) => {
        const label = document.createElement("small");
        label.textContent = "Case " + (i + 1) + "." + (j + 1);
        box.append(label, example(p, c));
      });
    else {
      box.insertAdjacentHTML("beforeend", "<small>Example</small>");
      box.append(example(p, cases.find((c) => c.args[0]?.length) || cases[0]));
    }
    root.append(box);
  });
  root.insertAdjacentHTML(
    "beforeend",
    n === 3
      ? "<h3>Interview debrief</h3><p>" +
          (p.follow ||
            "What would change if the input no longer fit in memory?") +
          " Explain time and space complexity and walk through one edge case.</p>"
      : '<p class="hint">Use Check to pass all unlocked cases and advance.</p>',
  );
  if (p.source && !testing) {
    const note = document.createElement("p");
    note.className = "hint";
    const link = document.createElement("a");
    link.textContent = "View source ↗";
    link.href = p.source;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    note.append(p.note + " The rules and tests are original. ",link);
    root.append(note);
  }
  root.scrollTop = 0;
}
function select(i) {
  cancel();
  index = i;
  localStorage.setItem("current-pad", i);
  testing = false;
  setCode(localStorage.getItem(key(i)) ?? problems[i].starter);
  renderStages();
  output("", "Run your own examples or check the current milestone.");
  $("chooser").close();
}
$("bank").onclick = () => {
  $("list").replaceChildren();
  for (const [name, group] of [
    ["Intern phone screen report", sourcedMocks.slice(0,1)],
    ["Intern prep guide", sourcedMocks.slice(1)],
    ["Additional mock interviews", interviews],
    ["Warmups", problems.slice(0, base)],
  ]) {
    $("list").insertAdjacentHTML("beforeend", "<h3>" + name + "</h3>");
    group.forEach((p) => {
      const i = problems.indexOf(p),
        btn = document.createElement("button");
      btn.innerHTML =
        p.title +
        "<span>" +
        p.difficulty +
        "　 " +
        (localStorage.getItem(stageKey(i)) || 0) +
        "/3</span>";
      btn.classList.toggle("chosen", index === i);
      btn.onclick = () => select(i);
      $("list").append(btn);
    });
  }
  $("chooser").showModal();
};
$("random").onclick = () =>
  select(base + Math.floor(Math.random() * (problems.length-base)));
$("prompt").onclick = () => {
  testing = false;
  renderStages();
};
$("examples").onclick = () => {
  testing = true;
  renderStages();
};
$("reset").onclick = () => {
  if (confirm("Clear this solution and lock its later milestones?")) {
    localStorage.removeItem(key(index));
    localStorage.removeItem(stageKey(index));
    select(index);
  }
};
function output(status, message, bad = false) {
  $("result").textContent = status;
  $("result").classList.toggle("bad", bad);
  $("output").textContent = message;
  $("output").scrollTop = 0;
}
function cancel() {
  clearTimeout(runTimer);
  worker?.terminate();
  worker = null;
  $("stop").hidden = true;
}
$("clear").onclick = () => output("", "");
$("stop").onclick = () => {
  cancel();
  output("Stopped", "Execution cancelled.");
};
$("run").onclick = () => execute(false);
$("check").onclick = () => execute(true);
function execute(check) {
  cancel();
  const p = problems[index],
    code = getCode(),
    n = stage();
  const cases = check
    ? p.test_groups
        .slice(0, visible())
        .flatMap((group, i) =>
          group.map((c, j) => ({ ...c, label: i + 1 + "." + (j + 1) })),
        )
    : [];
  const current = (worker = new Worker("python-worker.js"));
  $("stop").hidden = false;
  output("Loading", "Starting Python…");
  function fail(message) {
    if (worker === current) {
      cancel();
      output("Error", message, true);
    }
  }
  runTimer = setTimeout(
    () => fail("Python could not load. Check your connection."),
    60000,
  );
  current.onerror = (e) => fail(e.message);
  current.onmessage = ({ data: d }) => {
    if (worker !== current) return;
    if (d.ready) {
      clearTimeout(runTimer);
      runTimer = setTimeout(
        () => fail("Execution exceeded five seconds."),
        5000,
      );
      output("Running", "");
      current.postMessage({
        code,
        fn: p.fn,
        cases,
        immutable_args: check ? cases[0].args.map((_, i) => i) : [],
      });
      return;
    }
    cancel();
    if (d.error) return output("Error", d.error, true);
    if (!check)
      return output(
        "Finished",
        d.logs || "No output. Use print() to inspect a result.",
      );
    const passed = d.results.filter((x) => x.pass).length;
    let summary = "";
    if (passed === cases.length && n < 3) {
      if (code !== getCode()) summary = "Code changed. Check again to advance.";
      else {
        localStorage.setItem(stageKey(index), n + 1);
        testing = false;
        renderStages();
        summary =
          n === 2
            ? "All milestones passed. Review the follow-up."
            : "Milestone " + (n + 2) + " unlocked.";
      }
    }
    const lines = d.results.map((x, i) =>
      x.pass
        ? "✓ Case " + cases[i].label
        : "✗ Case " +
          cases[i].label +
          "  " +
          call(p, cases[i]) +
          "\n" +
          (x.error || "Expected " + x.expected + "\nReceived " + x.actual),
    );
    output(
      passed + "/" + cases.length + " passed",
      [summary, ...lines, d.logs].filter(Boolean).join("\n"),
      passed !== cases.length,
    );
  };
}
$("settings").onclick = () => $("prefs").showModal();
document
  .querySelectorAll("dialog .close")
  .forEach((b) => (b.onclick = () => b.closest("dialog").close()));
function preferences() {
  document.body.style.setProperty("--size", $("font").value + "px");
  codeEditor.setOption("lineWrapping", $("wrap").checked);
  codeEditor.refresh();
  localStorage.setItem("editor-size", $("font").value);
  localStorage.setItem("editor-wrap", $("wrap").checked);
}
function pyRepr(value) {
  if (value === null) return "None";
  if (value === true) return "True";
  if (value === false) return "False";
  if (typeof value === "string") return JSON.stringify(value);
  if (Array.isArray(value)) return "[" + value.map(pyRepr).join(", ") + "]";
  if (typeof value === "object")
    return (
      "{" +
      Object.entries(value)
        .map(([k, v]) => pyRepr(k) + ": " + pyRepr(v))
        .join(", ") +
      "}"
    );
  return String(value);
}
function getCode() {
  return codeEditor ? codeEditor.getValue() : $("editor").value;
}
function setCode(value) {
  if (codeEditor) {
    codeEditor.setValue(value);
    codeEditor.clearHistory();
    codeEditor.setCursor(0, 0);
  } else $("editor").value = value;
}
function setupEditor() {
  if (typeof CodeMirror === "undefined") {
    $("editor").addEventListener("input", () =>
      localStorage.setItem(key(index), $("editor").value),
    );
    return;
  }
  codeEditor = CodeMirror.fromTextArea($("editor"), {
    mode: "python",
    theme: "practicepad",
    lineNumbers: true,
    indentUnit: 4,
    tabSize: 4,
    indentWithTabs: false,
    smartIndent: true,
    matchBrackets: true,
    autoCloseBrackets: true,
    styleActiveLine: true,
    lineWrapping: false,
    viewportMargin: 20,
    extraKeys: {
      "Shift-Ctrl-Enter": () => execute(true),
      "Shift-Cmd-Enter": () => execute(true),
      Tab: (cm) =>
        cm.somethingSelected()
          ? cm.indentSelection("add")
          : cm.replaceSelection("    ", "end"),
      "Shift-Tab": (cm) => cm.indentSelection("subtract"),
      "Ctrl-Enter": () => $("run").click(),
      "Cmd-Enter": () => $("run").click(),
    },
  });
  codeEditor
    .getWrapperElement()
    .setAttribute("aria-label", "Python code editor");
  codeEditor.on("change", () =>
    localStorage.setItem(key(index), codeEditor.getValue()),
  );
  codeEditor.on("cursorActivity", () => {
    const p = codeEditor.getCursor();
    $("cursor-status").textContent = `Ln ${p.line + 1}, Col ${p.ch + 1}`;
  });
}
function setupOutputResizer() {
  const handle = $("console-resizer"),
    panel = $("console"),
    parent = document.querySelector(".code");
  function resize(height) {
    const max = Math.max(100, parent.clientHeight - 200);
    panel.style.height = Math.max(100, Math.min(max, height)) + "px";
    if (codeEditor) codeEditor.refresh();
  }
  handle.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    const startY = event.clientY,
      startHeight = panel.getBoundingClientRect().height;
    handle.setPointerCapture(event.pointerId);
    const move = (e) => resize(startHeight + startY - e.clientY);
    const end = () => {
      handle.removeEventListener("pointermove", move);
      handle.removeEventListener("pointerup", end);
      handle.removeEventListener("pointercancel", end);
    };
    handle.addEventListener("pointermove", move);
    handle.addEventListener("pointerup", end);
    handle.addEventListener("pointercancel", end);
  });
  handle.addEventListener("keydown", (event) => {
    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      event.preventDefault();
      resize(
        panel.getBoundingClientRect().height +
          (event.key === "ArrowUp" ? 20 : -20),
      );
    }
  });
}
function isEditorEvent(event) {
  return (
    event.target === $("editor") ||
    !!(codeEditor && codeEditor.getWrapperElement().contains(event.target))
  );
}
const sessionKey = "practicepad-session-v2";
let awaySince = null,
  fullscreenWasRequested = false;
function saveSession() {
  localStorage.setItem(
    sessionKey,
    JSON.stringify({ session, end, events, awaySince, fullscreenWasRequested }),
  );
}
function restoreSession() {
  try {
    const saved = JSON.parse(localStorage.getItem(sessionKey));
    if (!saved) return;
    session = !!saved.session;
    end = saved.end || 0;
    events = Array.isArray(saved.events) ? saved.events : [];
    awaySince = saved.awaySince || null;
    fullscreenWasRequested = !!saved.fullscreenWasRequested;
  } catch (e) {
    console.warn("Could not restore session", e);
  }
}
function updateMonitor() {
  const flags = events.filter((e) => e.flag).length;
  $("start").textContent = session ? "End session" : "Start session";
  $("session-status").textContent = session
    ? "●  SESSION ACTIVE"
    : "●  SESSION NOT STARTED";
  $("monitor-state").textContent = session ? "ON" : "OFF";
  $("summary").textContent = session
    ? `${flags} flagged event${flags === 1 ? "" : "s"} · monitoring active`
    : events.length
      ? `${flags} flagged event${flags === 1 ? "" : "s"} in last session.`
      : "Start a session to track focus events.";
  $("log").textContent = `${session ? "Monitoring" : "Activity"} (${flags}) ↗`;
}
function record(message, flag = false) {
  if (!session) return;
  events.push({ at: new Date().toISOString(), message, flag });
  saveSession();
  updateMonitor();
  if (flag) {
    $("notice").textContent = "⚠ " + message + "  ·  Review in activity log";
    $("notice").classList.remove("hidden");
  }
}
function duration(ms) {
  let seconds = Math.max(0, Math.round(ms / 1000));
  return seconds < 60
    ? `${seconds}s`
    : `${Math.floor(seconds / 60)}m ${seconds % 60}s`;
}
function leave(reason) {
  if (!session) return;
  if (!awaySince) {
    awaySince = Date.now();
    record(reason, true);
  } else saveSession();
}
function back() {
  if (!session || !awaySince || document.hidden || !document.hasFocus()) return;
  const elapsed = Date.now() - awaySince;
  awaySince = null;
  record(`Focus returned after ${duration(elapsed)} away`);
}
document.addEventListener("visibilitychange", () => {
  if (document.hidden)
    leave("Page hidden: tab switch, browser minimized, or app switch");
  else back();
});
window.addEventListener("blur", () => leave("Browser window lost focus"));
window.addEventListener("focus", back);
window.addEventListener("pagehide", () =>
  leave("Page closed, reloaded, or navigated away"),
);
window.addEventListener("pageshow", (e) => {
  if (e.persisted) back();
});
document.addEventListener("paste", (e) => {
  if (isEditorEvent(e)) record("Paste detected in editor", true);
});
document.addEventListener("drop", (e) => {
  if (isEditorEvent(e)) record("Content dropped into editor", true);
});
document.addEventListener("copy", (e) => {
  if (isEditorEvent(e)) record("Code copied from editor");
});
document.addEventListener("cut", (e) => {
  if (isEditorEvent(e)) record("Code cut from editor");
});
document.addEventListener("fullscreenchange", () => {
  if (session && fullscreenWasRequested && !document.fullscreenElement)
    record("Fullscreen exited", true);
});
$("fullscreen").onclick = async () => {
  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else {
      await document.documentElement.requestFullscreen();
      fullscreenWasRequested = true;
      saveSession();
    }
  } catch (e) {
    $("notice").textContent = "Fullscreen is unavailable in this browser.";
    $("notice").classList.remove("hidden");
  }
};
$("start").onclick = () => {
  if (session) {
    record("Session ended");
    session = false;
    awaySince = null;
    saveSession();
    updateMonitor();
    $("log").click();
    return;
  }
  events = [];
  awaySince = null;
  $("clock").textContent = "60:00";
  session = true;
  end = Date.now() + 60 * 60 * 1000;
  fullscreenWasRequested = !!document.fullscreenElement;
  $("notice").classList.add("hidden");
  record("Session started");
  if (document.hidden || !document.hasFocus())
    leave("Session started without browser focus");
};
function tick() {
  if (!session) return;
  let left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
  $("clock").textContent =
    String(Math.floor(left / 60)).padStart(2, "0") +
    ":" +
    String(left % 60).padStart(2, "0");
  if (!left) {
    record("Time expired");
    session = false;
    awaySince = null;
    saveSession();
    updateMonitor();
    $("log").click();
  }
}
setInterval(() => {
  tick();
  if (!session) return;
  if (document.hidden || !document.hasFocus())
    leave("Page hidden or browser focus lost");
  else back();
}, 250);
$("log").onclick = () => {
  $("modalTitle").textContent = "Session activity";
  const body = $("modalBody");
  body.replaceChildren();
  const note = document.createElement("p");
  note.textContent =
    "Flags are observable browser events, not proof of cheating. The browser cannot see other apps, other devices, or AI use. Sessions and logs remain in this browser. Focus can change for innocent reasons.";
  body.append(note);
  const ul = document.createElement("ul");
  events.forEach((e) => {
    let li = document.createElement("li");
    li.textContent =
      (e.flag ? "⚠  " : "") +
      new Date(e.at).toLocaleTimeString() +
      " — " +
      e.message;
    ul.append(li);
  });
  body.append(ul);
  if (!events.length) {
    let p = document.createElement("p");
    p.textContent =
      "No events recorded yet. Start a session to begin monitoring.";
    body.append(p);
  }
  $("modal").classList.remove("hidden");
};
$("close").onclick = () => $("modal").classList.add("hidden");
$("modal").onclick = (e) => {
  if (e.target === $("modal")) $("modal").classList.add("hidden");
};
setupEditor();
setupOutputResizer();
$("font").value = localStorage.getItem("editor-size") || 15;
$("wrap").checked = localStorage.getItem("editor-wrap") !== "false";
$("font").oninput = $("wrap").onchange = preferences;
preferences();
restoreSession();
select(index);
updateMonitor();
if (session) {
  if (awaySince) {
    const elapsed = Date.now() - awaySince;
    awaySince = null;
    record(`Page reopened after ${duration(elapsed)} away`);
  } else {
    record("Session restored after reload or interruption", true);
  }
  tick();
}
