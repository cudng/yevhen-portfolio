import { Badge } from "@/components/ui/badge"

const categories = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <circle cx="9" cy="9" r="2" />
        <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
      </svg>
    ),
    title: "Python GUI (Flet)",
    description:
      "Cross-platform desktop applications built with Python. Modern interfaces, reactive state management, and native performance.",
    tags: ["Python", "Flet", "Desktop"],
    gradient: "from-cyan-500/10 to-blue-500/5",
    iconGlow: "group-hover:shadow-cyan-500/30",
    iconBg: "bg-cyan-500/15 text-cyan-400",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 8V4H8" />
        <rect width="16" height="12" x="4" y="8" rx="2" />
        <path d="M2 14h2" />
        <path d="M20 14h2" />
        <path d="M15 13v2" />
        <path d="M9 13v2" />
      </svg>
    ),
    title: "Python + AI Automation",
    description:
      "Intelligent workflows automating repetitive tasks. Integrating LLMs and computer vision to streamline business logic.",
    tags: ["Python", "OpenAI", "LangChain"],
    gradient: "from-violet-500/10 to-purple-500/5",
    iconGlow: "group-hover:shadow-violet-500/30",
    iconBg: "bg-violet-500/15 text-violet-400",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M7 7h3v3H7z" />
        <path d="M14 7h3" />
        <path d="M14 11h3" />
        <path d="M7 14h10v3H7z" />
      </svg>
    ),
    title: "Websites w/ AI",
    description:
      "Next-gen web applications featuring dynamic AI content generation, chatbots, and personalized user experiences.",
    tags: ["React", "Next.js", "AI"],
    gradient: "from-blue-500/10 to-sky-500/5",
    iconGlow: "group-hover:shadow-blue-500/30",
    iconBg: "bg-blue-500/15 text-blue-400",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    ),
    title: "Chrome Extensions",
    description:
      "Browser productivity tools that integrate seamlessly with your workflow. Enhancing browsing capabilities with custom scripts.",
    tags: ["JavaScript", "Chrome API", "Manifest V3"],
    gradient: "from-emerald-500/10 to-green-500/5",
    iconGlow: "group-hover:shadow-emerald-500/30",
    iconBg: "bg-emerald-500/15 text-emerald-400",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
      </svg>
    ),
    title: "SaaS Projects",
    description:
      "Scalable Software-as-a-Service platforms. From MVP to production with robust backend architecture and subscription handling.",
    tags: ["React", "Node.js", "Stripe"],
    gradient: "from-amber-500/10 to-orange-500/5",
    iconGlow: "group-hover:shadow-amber-500/30",
    iconBg: "bg-amber-500/15 text-amber-400",
  },
]

export function ProjectCategories() {
  return (
    <section className="px-6 md:px-12 lg:px-20 py-16">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-foreground">Project Categories</h2>
        <a
          href="#"
          className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
        >
          View all
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </a>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((cat) => (
          <div
            key={cat.title}
            className={`group relative cursor-pointer rounded-2xl border border-white/[0.06] bg-gradient-to-br ${cat.gradient} backdrop-blur-sm p-6 transition-all duration-300 hover:scale-[1.02] hover:border-white/[0.12]`}
          >
            {/* Header row: icon + title + arrow */}
            <div className="flex items-center gap-3 mb-4">
              <div className={`p-2.5 rounded-xl ${cat.iconBg} transition-shadow duration-300 shadow-lg shadow-transparent ${cat.iconGlow}`}>
                {cat.icon}
              </div>
              <h3 className="text-base font-semibold text-foreground flex-1">
                {cat.title}
              </h3>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0"
              >
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </div>

            {/* Description */}
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              {cat.description}
            </p>

            {/* Tech stack badges */}
            <div className="flex flex-wrap gap-1.5">
              {cat.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="text-[11px] px-2 py-0.5 h-auto border-white/[0.08] text-muted-foreground bg-white/[0.03]">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        ))}

        {/* Have an Idea card */}
        <div className="group relative cursor-pointer rounded-2xl border border-dashed border-white/[0.08] bg-gradient-to-br from-white/[0.02] to-transparent backdrop-blur-sm p-6 flex flex-col items-center justify-center text-center transition-all duration-300 hover:scale-[1.02] hover:border-white/[0.15]">
          <div className="p-3 rounded-full border border-white/[0.1] mb-4 group-hover:border-white/[0.2] group-hover:shadow-lg group-hover:shadow-primary/10 transition-all duration-300">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-muted-foreground group-hover:text-primary transition-colors"
            >
              <path d="M5 12h14" />
              <path d="M12 5v14" />
            </svg>
          </div>
          <h3 className="text-base font-semibold text-foreground mb-1">
            Have an Idea?
          </h3>
          <p className="text-sm text-muted-foreground">
            Let&apos;s build something custom together.
          </p>
        </div>
      </div>
    </section>
  )
}
