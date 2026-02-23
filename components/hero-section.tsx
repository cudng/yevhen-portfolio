import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="flex flex-col items-center justify-center text-center px-6 pt-8 pb-8 md:pt-12 md:pb-12">
      {/* Availability badge */}
      <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm text-muted-foreground mb-5">
        <span className="size-2 rounded-full bg-green-500 animate-pulse" />
        Available for new projects
      </div>

      {/* Heading */}
      <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight max-w-3xl mb-4">
        Building{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
          Intelligent
        </span>
        <br />
        Systems
      </h1>

      {/* Subtitle */}
      <p className="text-foreground/70 text-base md:text-lg max-w-xl mb-8 leading-relaxed">
        Full-stack developer specializing in Python automation, AI integration,
        and scalable web solutions. Crafting digital experiences that merge
        function with elegance.
      </p>

      {/* CTA Buttons */}
      <div className="flex items-center gap-4">
        <Button size="lg" className="px-6">
          View Work
        </Button>
        <Button variant="outline" size="lg" className="px-6">
          Contact Me
        </Button>
      </div>
    </section>
  )
}
