export default function PortfolioCVWebsite() {
  const skills = [
    "React",
    "TypeScript",
    "Node.js",
    "Python",
    "UI/UX Design",
    "Cloud Computing",
  ];

  const projects = [
    {
      title: "AI Research Assistant",
      description:
        "Built a smart assistant that summarizes technical papers and generates study notes using modern AI tooling.",
    },
    {
      title: "Analytics Dashboard",
      description:
        "Designed a responsive dashboard with real-time data visualization and user authentication.",
    },
    {
      title: "Portfolio Platform",
      description:
        "Created a fast, SEO-friendly portfolio site optimized for recruiters and freelance clients.",
    },
  ];

  const experience = [
    {
      role: "Frontend Developer",
      company: "Your Company",
      period: "2023 — Present",
      details:
        "Developed scalable web applications with a focus on performance, accessibility, and clean UI design.",
    },
    {
      role: "Freelance Developer",
      company: "Self-Employed",
      period: "2021 — 2023",
      details:
        "Worked with startups and creators to design and build modern digital experiences.",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden selection:bg-cyan-400/20">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[10%] w-[40rem] h-[40rem] bg-cyan-500/10 blur-[140px] rounded-full" />
        <div className="absolute bottom-[-20%] right-[5%] w-[35rem] h-[35rem] bg-fuchsia-500/10 blur-[140px] rounded-full" />
        <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:80px_80px]" />
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-2xl bg-black/40 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold tracking-wide">YourName</h1>

          <div className="hidden md:flex gap-6 text-sm text-zinc-300">
            <a href="#about" className="hover:text-white transition-colors">
              About
            </a>
            <a href="#projects" className="hover:text-white transition-colors">
              Projects
            </a>
            <a href="#experience" className="hover:text-white transition-colors">
              Experience
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-6 pt-28 pb-24">
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-cyan-400/20 bg-white/[0.03] backdrop-blur-xl text-sm text-zinc-300 mb-8 shadow-[0_0_30px_rgba(34,211,238,0.08)]">
              <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
              Open to opportunities & collaborations
            </div>

            <h2 className="text-6xl md:text-8xl font-semibold tracking-[-0.06em] leading-[0.95]">
              Sleek.
              <br />
              <span className="bg-gradient-to-r from-white via-cyan-200 to-fuchsia-300 text-transparent bg-clip-text">
                Intelligent.
              </span>
              <br />
              Modern.
            </h2>

            <p className="mt-8 text-xl text-zinc-400 max-w-2xl leading-relaxed font-light">
              I create elegant digital experiences that blend minimalist design,
              modern engineering, and subtle futuristic aesthetics.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="group px-7 py-4 rounded-full bg-white text-black font-medium hover:scale-[1.03] transition-all duration-300 flex items-center gap-2"
              >
                Explore Work
                <span className="text-lg group-hover:translate-x-1 transition-transform">→</span>
              </a>

              <a
                href="/cv.pdf"
                className="px-7 py-4 rounded-full border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] transition-all duration-300 backdrop-blur-xl"
              >
                Download CV
              </a>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="absolute inset-0 bg-cyan-500/10 blur-3xl rounded-full" />

            <div className="relative rounded-[2.5rem] border border-white/10 bg-white/[0.04] backdrop-blur-2xl p-5 shadow-[0_0_80px_rgba(34,211,238,0.08)]">
              <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-cyan-400/10 to-fuchsia-500/10 opacity-60" />

              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-900 aspect-[4/5] w-[320px] md:w-[380px] flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1200&auto=format&fit=crop"
                  alt="Profile"
                  className="w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-sm uppercase tracking-[0.3em] text-cyan-300 mb-2">
                    Developer · Designer
                  </p>
                  <h3 className="text-3xl font-semibold tracking-tight">
                    Your Name
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-3 gap-10">
          <div>
            <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm">
              About Me
            </p>
            <h3 className="text-4xl font-bold mt-4 leading-tight">
              Building products people love to use.
            </h3>
          </div>

          <div className="lg:col-span-2 bg-white/[0.03] border border-white/10 rounded-[2.5rem] p-10 backdrop-blur-2xl shadow-[0_0_50px_rgba(255,255,255,0.03)]">
            <p className="text-zinc-300 leading-relaxed text-lg">
              Passionate developer focused on creating fast, intuitive, and visually polished web applications. I enjoy solving complex problems, learning new technologies, and collaborating with teams to build meaningful products.
            </p>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="max-w-7xl mx-auto px-6 py-24">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm">
              Portfolio
            </p>
            <h3 className="text-4xl font-bold mt-4">Featured Projects</h3>
          </div>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group rounded-[2.2rem] border border-white/10 bg-white/[0.03] backdrop-blur-2xl p-7 hover:bg-white/[0.06] transition-all duration-500 hover:-translate-y-2 hover:border-cyan-400/20 hover:shadow-[0_0_40px_rgba(34,211,238,0.08)]"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400/80 to-fuchsia-500/80 mb-6" />

              <h4 className="text-2xl font-semibold mb-3">{project.title}</h4>

              <p className="text-zinc-400 leading-relaxed">
                {project.description}
              </p>

              <button className="mt-6 text-cyan-400 group-hover:translate-x-1 transition-transform">
                View Project →
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="max-w-7xl mx-auto px-6 py-24">
        <div className="mb-10">
          <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm">
            Career
          </p>
          <h3 className="text-4xl font-bold mt-4">Experience</h3>
        </div>

        <div className="space-y-6">
          {experience.map((item) => (
            <div
              key={item.role}
              className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <h4 className="text-2xl font-semibold">{item.role}</h4>
                  <p className="text-zinc-400 mt-1">{item.company}</p>
                </div>

                <span className="text-sm text-zinc-500">{item.period}</span>
              </div>

              <p className="mt-6 text-zinc-300 leading-relaxed">
                {item.details}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-5xl mx-auto px-6 py-24">
        <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-10 text-center backdrop-blur-xl">
          <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm">
            Get In Touch
          </p>

          <h3 className="text-4xl md:text-5xl font-bold mt-4 leading-tight">
            Let's build something great together.
          </h3>

          <p className="mt-6 text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Whether you have a project idea, freelance opportunity, or just want to connect — feel free to reach out.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="mailto:your@email.com"
              className="group px-7 py-4 rounded-full bg-white text-black font-medium hover:scale-[1.03] transition-all duration-300 flex items-center gap-2"
            >
              <span>✉</span>
              Email Me
            </a>

            <a
              href="https://linkedin.com"
              className="px-7 py-4 rounded-full border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] transition-all duration-300 flex items-center gap-2"
            >
              <span>in</span>
              LinkedIn
            </a>

            <a
              href="https://github.com"
              className="px-7 py-4 rounded-full border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] transition-all duration-300 flex items-center gap-2"
            >
              <span>◉</span>
              GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 px-6 text-center text-zinc-500 text-sm">
        © 2026 YourName — Built with React & Tailwind CSS.
      </footer>
    </div>
  );
}
