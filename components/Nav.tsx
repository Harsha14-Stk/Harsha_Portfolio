"use client";

import { useState } from "react";

const links = [
  ["about", "about"],
  ["education", "education"],
  ["experience", "experience"],
  ["projects", "projects"],
  ["certs", "certs"],
  ["skills", "skills"],
  ["contact", "contact"],
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-bg/90 backdrop-blur-sm border-b border-border">
      <nav className="max-w-[920px] mx-auto flex items-center justify-between px-6 py-[0.9rem] relative">
        <div className="font-mono text-[0.95rem] text-accent">
          Harsha<span className="text-textDim">@</span>portfolio<span className="text-textDim">:~$</span>
        </div>

        <ul className="hidden md:flex gap-[1.4rem] list-none m-0 p-0">
          {links.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className="font-mono text-[0.85rem] text-textDim hover:text-accent no-underline">
                {label}
              </a>
            </li>
          ))}
        </ul>

        <button
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label="Toggle menu"
          className="md:hidden border border-border rounded px-[0.6rem] py-[0.4rem] font-mono text-text bg-transparent"
        >
          menu
        </button>

        {open && (
          <ul className="md:hidden flex flex-col gap-[0.9rem] absolute top-full left-0 right-0 bg-panel border-b border-border px-6 py-4 list-none">
            {links.map(([id, label]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className="font-mono text-[0.85rem] text-textDim hover:text-accent no-underline"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  );
}
