import Nav from "@/components/Nav";
import TopBar from "@/components/TopBar";
import Terminal from "@/components/Terminal";
import ContactForm from "@/components/ContactForm";
import { data } from "@/data/portfolio";

function Entry({
  id,
  tag,
  title,
  children,
}: {
  id: string;
  tag: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="py-[2.6rem] border-t border-border">
      <div className="flex items-baseline gap-[0.7rem] mb-[1.1rem]">
        <span className="font-mono text-[0.72rem] text-accentDim border border-border rounded px-[0.5rem] py-[0.15rem] uppercase tracking-wide">
          {tag}
        </span>
        <h2 className="font-mono text-[1.15rem] font-semibold text-text">{title}</h2>
      </div>
      {children}
    </section>
  );
}

export default function Home() {
  const aboutLines = data.about.match(/[^.]+[.]+/g) ?? [data.about];

  return (
    <>
      <TopBar />
      <Nav />

      <main className="max-w-[920px] mx-auto px-6">
        {/* Hero */}
        <section id="top" className="pt-12 pb-8">
          <Terminal />
          <p className="mt-[0.9rem] font-mono text-[0.78rem] text-textDim">
            Type <b className="text-accent font-medium">ls</b> to see commands, or click a section in the menu
            above.
          </p>
        </section>

        <Entry id="about" tag="01" title="about">
          <div className="grid grid-cols-[3.2rem_1fr] bg-panel border border-border rounded-lg overflow-hidden">
            <div className="bg-panel2 text-textDim font-mono text-[0.78rem] text-right px-[0.6rem] py-4 border-r border-border leading-[1.9] select-none">
              {aboutLines.map((_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>
            <div className="px-[1.2rem] py-4">
              <p className="m-0 text-[0.96rem]">{data.about}</p>
            </div>
          </div>
        </Entry>

        <Entry id="education" tag="02" title="education">
          <div className="border border-border rounded-lg overflow-hidden">
            {data.education.map((it, i) => (
              <div key={i} className="px-[1.2rem] py-4 border-b border-border last:border-b-0 bg-panel">
                <div className="flex justify-between gap-4 flex-wrap items-baseline">
                  <div>
                    <span className="font-semibold text-text">{it.degree}</span>{" "}
                    <span className="text-accent font-mono text-[0.85rem]">· {it.org}</span>
                  </div>
                  <div className="font-mono text-[0.78rem] text-textDim whitespace-nowrap">{it.date}</div>
                </div>
                <p className="mt-2 text-textDim text-[0.92rem]">{it.desc}</p>
              </div>
            ))}
          </div>
        </Entry>

        <Entry id="experience" tag="03" title="experience">
          <div className="border border-border rounded-lg overflow-hidden">
            {data.experience.map((it, i) => (
              <div key={i} className="px-[1.2rem] py-4 border-b border-border last:border-b-0 bg-panel">
                <div className="flex justify-between gap-4 flex-wrap items-baseline">
                  <div>
                    <span className="font-semibold text-text">{it.role}</span>{" "}
                    <span className="text-accent font-mono text-[0.85rem]">· {it.org}</span>
                  </div>
                  <div className="font-mono text-[0.78rem] text-textDim whitespace-nowrap">{it.date}</div>
                </div>
                <p className="mt-2 text-textDim text-[0.92rem]">{it.desc}</p>
              </div>
            ))}
          </div>
        </Entry>

        <Entry id="projects" tag="04" title="projects">
          <div className="grid gap-px bg-border border border-border rounded-lg overflow-hidden sm:grid-cols-2 lg:grid-cols-3">
            {data.projects.map((p) => (
              <div key={p.name} className="bg-panel px-[1.2rem] py-[1.1rem]">
                <div className="font-mono text-[0.72rem] text-accentDim mb-[0.6rem]">{p.path}</div>
                <h3 className="text-[0.98rem] text-text mb-[0.4rem] font-semibold">{p.name}</h3>
                <p className="text-textDim text-[0.88rem] mb-[0.8rem]">{p.desc}</p>
                <div className="flex flex-wrap gap-[0.4rem] mt-[0.2rem]">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[0.72rem] text-textDim border border-border rounded-full px-[0.5rem] py-[0.15rem]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4 mt-[0.8rem] font-mono text-[0.8rem]">
                  {p.repo && (
                    <a href={p.repo} target="_blank" rel="noopener">
                      source →
                    </a>
                  )}
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noopener">
                      demo →
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Entry>

        <Entry id="certs" tag="05" title="certifications">
          <div className="border border-border rounded-lg overflow-hidden">
            {data.certifications.map((c, i) => (
              <div
                key={i}
                className="flex justify-between gap-4 flex-wrap items-baseline px-[1.1rem] py-[0.85rem] bg-panel border-b border-border last:border-b-0"
              >
                <div>
                  <div className="text-text font-medium">{c.name}</div>
                  <div className="font-mono text-[0.8rem] text-textDim">{c.issuer}</div>
                </div>
                <div className="font-mono text-[0.78rem] text-accentDim whitespace-nowrap">{c.date}</div>
              </div>
            ))}
          </div>
        </Entry>

        <Entry id="skills" tag="06" title="skills">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Object.entries(data.skills).map(([group, items]) => (
              <div key={group} className="bg-panel border border-border rounded-lg px-[1.1rem] py-4">
                <h3 className="text-[0.82rem] text-accent uppercase tracking-wide mb-[0.7rem]">{group}</h3>
                <ul className="list-none m-0 p-0 flex flex-col gap-[0.45rem]">
                  {items.map(([name, level]) => (
                    <li key={name} className="flex justify-between text-[0.86rem] text-textDim">
                      <span>{name}</span>
                      <span className="text-accentDim font-mono text-[0.75rem]">{level}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Entry>

        <Entry id="contact" tag="07" title="contact">
          <ContactForm />
        </Entry>
      </main>

      <footer className="border-t border-border py-8 text-center">
        <p className="font-mono text-[0.78rem] text-textDim m-0 mb-1">
          {data.name} · built with Next.js, React &amp; Tailwind CSS
        </p>
        <p className="font-mono text-[0.78rem] text-textDim m-0">
          © {new Date().getFullYear()} — <a href="#top">back to top ↑</a>
        </p>
      </footer>
    </>
  );
}
