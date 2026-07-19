import { data } from "@/data/portfolio";

export default function TopBar() {
  return (
    <div className="border-b border-border bg-bg">
      <div className="max-w-[920px] mx-auto px-6 py-5 text-center">
        <h1 className="font-mono text-[1.6rem] sm:text-[1.9rem] font-semibold text-text tracking-tight">
          {data.name}
        </h1>
        <p className="mt-1 font-mono text-[0.88rem] text-accent">{data.role}</p>

        <div className="flex flex-wrap justify-center gap-x-[1.1rem] gap-y-[0.4rem] mt-[0.7rem] font-mono text-[0.82rem]">
          {data.contact.location && (
            <span className="text-textDim">{data.contact.location}</span>
          )}
          <a href={`mailto:${data.contact.email}`} className="text-textDim hover:text-accent">
            {data.contact.email}
          </a>
          {data.contact.phone && (
            <a href={`tel:${data.contact.phone}`} className="text-textDim hover:text-accent">
              {data.contact.phone}
            </a>
          )}
          <a href={data.contact.linkedin} target="_blank" rel="noopener" className="text-textDim hover:text-accent">
            {data.contact.linkedin.replace("https://", "")}
          </a>
          <a href={data.contact.github} target="_blank" rel="noopener" className="text-textDim hover:text-accent">
            {data.contact.github.replace("https://", "")}
          </a>
          <a href={data.contact.resume} target="_blank" rel="noopener" className="text-textDim hover:text-accent">
            résumé.pdf
          </a>
        </div>
      </div>
    </div>
  );
}