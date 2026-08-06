export const initTerminal = ({ reduceMotion }) => {
  document.querySelectorAll(".terminal-window").forEach((terminal) => {
    const form = terminal.querySelector("[data-terminal-form]");
    const input = terminal.querySelector("[data-terminal-input]");
    const output = terminal.querySelector("[data-terminal-output]");
    const commandEcho = terminal.querySelector("[data-terminal-command]");
    const demoPointer = terminal.querySelector(".terminal-demo-pointer");
    const shortcuts = [...terminal.querySelectorAll("[data-terminal-shortcut]")];
    if (!form || !input || !output || !commandEcho) return;

    const responses = {
      help: `
        <p class="terminal-message"><strong>whoami</strong> — profile &nbsp; <strong>route</strong> — study path<br />
        <strong>runtime</strong> — local system &nbsp; <strong>clear</strong> — reset</p>
      `,
      whoami: `
        <p><span>Name</span><i>:</i><b class="terminal-value"><strong>Feiyang Ying</strong></b></p>
        <p><span>Role</span><i>:</i><b class="terminal-value">Undergraduate Researcher</b></p>
        <p><span>Study</span><i>:</i><b class="terminal-value">Chongqing University</b></p>
        <p><span>Code</span><i>:</i><b class="terminal-value">Python / C++ / TypeScript</b></p>
        <p><span>Focus</span><i>:</i><b class="terminal-value"><strong>NLP × Reliable Systems</strong></b></p>
        <p><span>Work</span><i>:</i><b class="terminal-value">02 papers / 01 project</b></p>
      `,
      route: `
        <p><span>2024</span><i>:</i><b class="terminal-value" aria-label="July 2024 — Economics and Business Administration">Jul · Econ. &amp; Business Admin.</b></p>
        <p><span>2025</span><i>:</i><b class="terminal-value" aria-label="July 2025 — Information Management and Information Systems">Jul · Information Mgmt. &amp; IS</b></p>
        <p><span>2026</span><i>:</i><b class="terminal-value" aria-label="February 2026 — Data Science and Big Data Technology">Feb · <strong>Data Science &amp; Big Data</strong></b></p>
        <p><span>Path</span><i>:</i><b class="terminal-value">business → systems → data</b></p>
      `,
      runtime: `
        <p><span>OS</span><i>:</i><b class="terminal-value">Windows · PowerShell</b></p>
        <p><span>GPU</span><i>:</i><b class="terminal-value"><strong>RTX 5090</strong> · gaming</b></p>
        <p><span>Code</span><i>:</i><b class="terminal-value">Python · PyTorch · Codex</b></p>
        <p><span>Music</span><i>:</i><b class="terminal-value" aria-label="Kanye West, Frank Ocean, Lana Del Rey">Kanye · Frank · Lana</b></p>
        <p><span>Games</span><i>:</i><b class="terminal-value" aria-label="PRAGMATA, Terraria, NARAKA, Palworld">PRAGMATA · Terraria · +2</b></p>
        <p><span>CUDA</span><i>:</i><b class="terminal-value">OOM · as tradition demands</b></p>
      `,
    };

    let demoRunning = false;
    let demoRunId = 0;
    let demoCommand = "whoami";
    let demoPointerAnimation = null;
    const pause = (duration) =>
      new Promise((resolve) => {
        window.setTimeout(resolve, duration);
      });

    const setActiveShortcut = (command) => {
      shortcuts.forEach((shortcut) => {
        const isActive = shortcut.dataset.terminalShortcut === command;
        shortcut.classList.toggle("is-active", isActive);
        shortcut.setAttribute("aria-pressed", String(isActive));
      });
    };

    const renderCommand = (command) => {
      commandEcho.textContent = command;
      setActiveShortcut(command);
      output.removeAttribute("aria-hidden");
      if (command === "clear") {
        output.replaceChildren();
      } else if (responses[command]) {
        output.innerHTML = responses[command];
      } else {
        output.innerHTML = `<p class="terminal-message">command not found. Type <strong>help</strong>.</p>`;
      }
    };

    const clearDemoState = () => {
      demoRunning = false;
      demoPointerAnimation?.cancel();
      demoPointer?.getAnimations().forEach((animation) => animation.cancel());
      terminal.classList.remove(
        "is-demo-running",
        "is-demo-clicking",
        "is-demo-typing",
        "is-demo-entering",
        "is-demo-preparing",
        "is-demo-output",
      );
    };

    const stopDemo = (command = null) => {
      demoRunId += 1;
      clearDemoState();
      if (command) renderCommand(command);
    };

    const runCommand = (rawCommand) => {
      const command = rawCommand.trim().toLowerCase() || "help";
      stopDemo();
      renderCommand(command);
      input.value = "";
      input.focus({ preventScroll: true });
    };

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      runCommand(input.value);
    });

    const playDemo = async (command) => {
      if (!terminal.hasAttribute("data-terminal-demo") || !demoPointer || reduceMotion) {
        runCommand(command);
        return;
      }

      stopDemo();
      const runId = demoRunId;
      demoCommand = command;
      demoRunning = true;
      terminal.classList.add("is-demo-running", "is-demo-preparing");
      commandEcho.textContent = "";
      output.innerHTML = responses[command];
      output.setAttribute("aria-hidden", "true");
      setActiveShortcut(command);

      await pause(150);
      if (runId !== demoRunId) return;

      demoPointerAnimation = demoPointer.animate(
        [
          {
            opacity: 0,
            transform: "translate(148px, -86px) rotate(-17deg) scale(0.96)",
          },
          {
            opacity: 1,
            offset: 0.16,
            transform: "translate(128px, -73px) rotate(-16deg) scale(1)",
          },
          {
            opacity: 1,
            offset: 0.72,
            transform: "translate(22px, -8px) rotate(-13deg) scale(1)",
          },
          {
            opacity: 1,
            transform: "translate(6px, -1px) rotate(-12deg) scale(1)",
          },
        ],
        {
          duration: 760,
          easing: "cubic-bezier(0.22, 0.78, 0.24, 1)",
          fill: "forwards",
        },
      );

      try {
        await demoPointerAnimation.finished;
      } catch {
        return;
      }
      if (runId !== demoRunId) return;

      terminal.classList.add("is-demo-clicking");
      await pause(150);
      if (runId !== demoRunId) return;

      terminal.classList.remove("is-demo-clicking");
      terminal.classList.add("is-demo-typing");
      demoPointer.animate(
        [
          { opacity: 1, transform: "translate(6px, -1px) rotate(-12deg) scale(1)" },
          { opacity: 0, transform: "translate(12px, 4px) rotate(-9deg) scale(0.92)" },
        ],
        { duration: 170, easing: "ease-out", fill: "forwards" },
      );

      const typingDelays = [72, 54, 68, 49, 82, 58, 64];
      for (let index = 0; index < command.length; index += 1) {
        if (runId !== demoRunId) return;
        commandEcho.textContent += command[index];
        await pause(typingDelays[index % typingDelays.length]);
      }

      if (runId !== demoRunId) return;
      terminal.classList.remove("is-demo-typing");
      terminal.classList.add("is-demo-entering");
      await pause(160);
      if (runId !== demoRunId) return;

      terminal.classList.remove("is-demo-entering");
      terminal.classList.remove("is-demo-preparing");
      output.removeAttribute("aria-hidden");
      terminal.classList.add("is-demo-output");
      await pause(600);

      if (runId !== demoRunId) return;
      clearDemoState();
    };

    shortcuts.forEach((shortcut) => {
      shortcut.addEventListener("click", () => {
        playDemo(shortcut.dataset.terminalShortcut || "whoami");
      });
    });

    terminal.addEventListener(
      "pointerdown",
      (event) => {
        if (demoRunning && !event.target.closest("[data-terminal-shortcut]")) {
          stopDemo(demoCommand);
        }
      },
      { capture: true },
    );

    window.addEventListener(
      "keydown",
      () => {
        if (demoRunning) stopDemo(demoCommand);
      },
      { capture: true },
    );

    setActiveShortcut(commandEcho.textContent.trim().toLowerCase());
    if (terminal.hasAttribute("data-terminal-demo") && !reduceMotion && demoPointer) {
      playDemo("whoami");
    }
  });
};
