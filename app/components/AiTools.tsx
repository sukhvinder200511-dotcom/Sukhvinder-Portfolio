const TOOLS = [
  { name: "Cursor", src: "/icons/cursor.svg", color: "#E8EEF8" },
  { name: "Claude", src: "/icons/claude.svg", color: "#D97757" },
  { name: "ChatGPT", src: "/icons/chatgpt.svg", color: "#10A37F" },
  { name: "Grok", src: "/icons/grok.svg", color: "#F8FBFF" },
  { name: "Gemini", src: "/icons/gemini.svg", color: "#8B7CFF" },
  { name: "Antigravity", src: "/icons/antigravity.svg", color: "#3186FF" },
] as const;

export default function AiTools() {
  return (
    <section
      id="ai-tools"
      className="relative overflow-hidden px-4 py-20 sm:px-8 lg:px-16 lg:py-28"
    >
      <div className="pointer-events-none absolute top-20 left-[10%] h-56 w-56 rounded-full bg-[var(--glow)] blur-3xl" />
      <div className="pointer-events-none absolute right-[8%] bottom-8 h-44 w-44 rounded-full bg-[var(--glow)] blur-3xl" />

      <div className="relative mx-auto max-w-[1400px]">
        <div data-reveal className="reveal">
          <p className="inline-flex rounded-full border border-[var(--accent)] px-4 py-1 text-xs font-semibold tracking-[0.18em] text-[var(--accent)]">
            AI TOOLS
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl lg:text-[42px]">
            AI tools I use
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            Assistants I use to plan, write, and ship frontend work faster.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-5">
          {TOOLS.map((tool, index) => (
            <li
              key={tool.name}
              data-reveal
              className="reveal"
              style={{
                ["--icon-color" as string]: tool.color,
                ["--delay" as string]: `${index * 0.05}s`,
              }}
            >
              <article className="group flex h-full flex-col items-center rounded-[22px] border border-[var(--header-border)] bg-[var(--skill-card)] px-4 py-6 text-center transition duration-300 hover:-translate-y-1.5 hover:border-[var(--icon-color)] hover:shadow-[0_16px_36px_color-mix(in_srgb,var(--icon-color)_22%,transparent)]">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[color-mix(in_srgb,var(--icon-color)_12%,transparent)] transition duration-300 group-hover:scale-110">
                  <img
                    src={tool.src}
                    alt=""
                    width={40}
                    height={40}
                    className="h-10 w-10 object-contain"
                  />
                </span>
                <h3 className="mt-4 text-sm font-semibold text-[var(--text)] sm:text-base">
                  {tool.name}
                </h3>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
