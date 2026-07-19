"use client";

import { useEffect, useRef, useState } from "react";
import { data } from "@/data/portfolio";

type LineType = { text: string; cls?: string; html?: boolean };

const bootLines: LineType[] = [
  { text: "whoami", cls: "text-accent" },
  { text: `${data.name} — ${data.role}`, cls: "text-ok" },
  { text: "Loading profile... done.", cls: "text-textDim" },
  { text: "Type 'ls' for a list of commands.", cls: "text-textDim" },
];

function scrollTo(id: string, smooth: boolean) {
  document.getElementById(id)?.scrollIntoView({ behavior: smooth ? "smooth" : "auto" });
}

export default function Terminal() {
  const [lines, setLines] = useState<LineType[]>([]);
  const [input, setInput] = useState("");
  const [reduceMotion, setReduceMotion] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Boot sequence — runs once on mount. Written to be safe under React
  // Strict Mode's dev-only double-invoke (mount → cleanup → mount).
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduceMotion(prefersReduced);

    let cancelled = false;
    const timers: ReturnType<typeof setInterval>[] = [];

    function typeLine(line: LineType) {
      return new Promise<void>((resolve) => {
        let i = 0;
        setLines((prev) => [...prev, { text: "", cls: line.cls }]);
        const iv = setInterval(() => {
          if (cancelled) {
            clearInterval(iv);
            resolve();
            return;
          }
          i++;
          setLines((prev) => {
            const copy = [...prev];
            copy[copy.length - 1] = { text: line.text.slice(0, i), cls: line.cls };
            return copy;
          });
          if (i >= line.text.length) {
            clearInterval(iv);
            resolve();
          }
        }, 14);
        timers.push(iv);
      });
    }

    async function boot() {
      for (const line of bootLines) {
        if (cancelled) return;
        if (prefersReduced) {
          setLines((prev) => [...prev, line]);
          continue;
        }
        await typeLine(line);
      }
      if (!cancelled) inputRef.current?.focus();
    }

    const startTimer = setTimeout(boot, 150);

    return () => {
      cancelled = true;
      clearTimeout(startTimer);
      timers.forEach(clearInterval);
    };
  }, []);

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [lines]);

  function print(text: string, cls?: string, html?: boolean) {
    setLines((prev) => [...prev, { text, cls, html }]);
  }

  function runCommand(raw: string) {
    const cmd = raw.trim().toLowerCase();
    print(`Harsha@portfolio:~$ ${raw}`, "text-accent");
    if (!cmd) return;

    switch (cmd) {
      case "ls":
        print("Available commands:", "text-textDim");
        print("  about          About me", "text-textDim");
        print("  skills         Technical skills", "text-textDim");
        print("  projects       View projects", "text-textDim");
        print("  experience     Work experience", "text-textDim");
        print("  education      Education", "text-textDim");
        print("  certifications Certificates", "text-textDim");
        print("  contact        Contact details", "text-textDim");
        print("  github         Open GitHub", "text-textDim");
        print("  linkedin       Open LinkedIn", "text-textDim");
        print("  resume         Download resume", "text-textDim");
        print("  date           Current date", "text-textDim");
        print("  whoami         Display profile", "text-textDim");
        print("  pwd            Print working directory", "text-textDim");
        print("  clear          Clear terminal", "text-textDim");
        break;
      case "about":
        print(data.about, "text-textDim");
        scrollTo("about", !reduceMotion);
        break;
      case "projects":
        data.projects.forEach((p) => print(`${p.name} — ${p.desc}`, "text-textDim"));
        scrollTo("projects", !reduceMotion);
        break;
      case "skills":
        Object.entries(data.skills).forEach(([g, items]) =>
          print(`${g}: ${items.map((i) => i[0]).join(", ")}`, "text-textDim")
        );
        scrollTo("skills", !reduceMotion);
        break;
      case "experience":
        data.experience.forEach((x) => print(`${x.role} @ ${x.org} (${x.date})`, "text-textDim"));
        scrollTo("experience", !reduceMotion);
        break;
      case "education":
        data.education.forEach((x) => print(`${x.degree} — ${x.org} (${x.date})`, "text-textDim"));
        scrollTo("education", !reduceMotion);
        break;
      case "contact":
        print(`email: ${data.contact.email}`, "text-textDim");
        print(`github: ${data.contact.github}`, "text-textDim");
        scrollTo("contact", !reduceMotion);
        break;
      case "github":
        print(`Opening ${data.contact.github} ...`, "text-textDim");
        window.open(data.contact.github, "_blank");
        break;
      case "resume":
        print("Opening résumé ...", "text-textDim");
        window.open(data.resumeUrl, "_blank");
        break;
      case "clear":
        setLines([]);
        break;
      case "whoami":
        print(`${data.name} — ${data.role}`, "text-ok");
        break;

      case "pwd":
        print("~/portfolio", "text-textDim");
        break;

      case "date":
        print(new Date().toString(), "text-textDim");
        break;

      case "linkedin":
        print(`Opening ${data.contact.linkedin}...`, "text-textDim");
        window.open(data.contact.linkedin, "_blank");
        break;

      case "certifications":
        data.certifications.forEach((c) =>
          print(`${c.name} — ${c.issuer} (${c.date})`, "text-textDim")
        );
        scrollTo("certifications", !reduceMotion);
        break;
    default:
        print(`command not found: ${raw} — type 'ls'`, "text-danger");
          }
        }

  return (
    <div
      className="rounded-[10px] border border-border bg-panel overflow-hidden shadow-[0_20px_60px_-20px_rgba(255,180,0,0.08)]"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="flex items-center gap-2 px-[0.9rem] py-[0.6rem] bg-panel2 border-b border-border">
        <span className="w-[11px] h-[11px] rounded-full bg-[#ff5f56] inline-block" />
        <span className="w-[11px] h-[11px] rounded-full bg-[#ffbd2e] inline-block" />
        <span className="w-[11px] h-[11px] rounded-full bg-[#27c93f] inline-block" />
        <span className="ml-[0.6rem] font-mono text-[0.78rem] text-textDim">
          Harsha@portfolio — zsh — 92×24
        </span>
      </div>

      <div
        ref={bodyRef}
        className="font-mono text-[0.92rem] px-[1.4rem] pt-[1.25rem] pb-[1.25rem] min-h-[280px] max-h-[420px] overflow-y-auto"
        aria-live="polite"
      >
        {lines.map((l, i) => (
          <div key={i} className={`whitespace-pre-wrap m-0 mb-[0.15rem] ${l.cls ?? ""}`}>
            {l.text}
          </div>
        ))}

        <div className="flex items-center gap-2 mt-[0.15rem]">
          <span className="text-accent shrink-0">Harsha@portfolio:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && input.trim()) {
                runCommand(input);
                setInput("");
              }
            }}
            autoComplete="off"
            autoFocus
            spellCheck={false}
            aria-label="Terminal command input"
            className="term-input flex-1 bg-transparent border-none text-text font-mono text-[0.92rem] outline-none caret-accent min-w-0"
          />
        </div>
      </div>
    </div>
  );
}
