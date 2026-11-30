import Link from 'next/link';
import AnimateOnScroll from '@/components/AnimateOnScroll';

const strengths = [
  {
    icon: '🏗️',
    title: 'System Architecture',
    description:
      'Design multi-tenant backends, layered RBAC & permission authorization, and resilient RESTful & WebSocket APIs.',
    accent: 'from-[#6366f1] to-[#818cf8]',
    borderColor: 'hover:border-[#6366f1]/30 dark:hover:border-[#6366f1]/20',
  },
  {
    icon: '🤖',
    title: 'AI & Agentic Systems',
    description:
      'Build local-first AI assistants, MCP tool layers, hybrid RAG pipelines, and privacy-preserving inference with Ollama & FastAPI.',
    accent: 'from-[#fb923c] to-[#fbbf24]',
    borderColor: 'hover:border-[#fb923c]/30 dark:hover:border-[#fb923c]/20',
  },
  {
    icon: '🚀',
    title: 'Full Stack & DevOps',
    description:
      'Ship production web and desktop apps with Next.js, Electron, Docker, and automated GitHub Actions CI/CD pipelines.',
    accent: 'from-[#22d3ee] to-[#34d399]',
    borderColor: 'hover:border-[#22d3ee]/30 dark:hover:border-[#22d3ee]/20',
  },
];

export default function About() {
  return (
    <div className="flex-1 bg-white dark:bg-[#0a0a12]">
      <main className="mx-auto max-w-4xl px-6 pt-10 pb-16 sm:pt-12 sm:pb-20">
        <AnimateOnScroll>
          <h2 className="mb-2 text-3xl font-bold text-slate-900 dark:text-[#e4e4e7]">
            About Me
          </h2>
        </AnimateOnScroll>

        {/* Bio text */}
        <AnimateOnScroll delay={100}>
          <div className="mt-6 space-y-5 text-base leading-[1.8] text-slate-600 dark:text-[#a1a1aa]">
            <p>
              I&apos;m a Full Stack Software Engineer who builds scalable web
              applications and backend systems, and also develops AI-powered
              products. I&apos;m currently a Full Stack Developer Intern at{' '}
              <strong className="font-medium text-slate-800 dark:text-[#e4e4e7]">
                Site Guru Pvt. Ltd.
              </strong>
              , where I independently designed and built a multi-organization
              SaaS ERP platform with role-based and module-level access control.
            </p>
            <p>
              I mainly work with{' '}
              <strong className="font-medium text-slate-800 dark:text-[#e4e4e7]">
                JavaScript, TypeScript, and Python
              </strong>
              . My stack includes Next.js, React, Vue.js, Node.js, and FastAPI,
              with MySQL, MongoDB, and SQLite for data. I also care about
              reliable deployments, so I use{' '}
              <strong className="font-medium text-slate-800 dark:text-[#e4e4e7]">
                Docker
              </strong>{' '}
              and{' '}
              <strong className="font-medium text-slate-800 dark:text-[#e4e4e7]">
                GitHub Actions
              </strong>{' '}
              to set up CI/CD pipelines.
            </p>
            <p>
              Some of my recent projects are{' '}
              <strong className="font-medium text-slate-800 dark:text-[#e4e4e7]">
                Jinn
              </strong>
              , a local-first desktop AI assistant built with Electron, FastAPI,
              MCP tools, and hybrid cloud/Ollama inference;{' '}
              <strong className="font-medium text-slate-800 dark:text-[#e4e4e7]">
                Mentovara
              </strong>
              , a multi-role EdTech platform with Razorpay webhook payments; and
              a{' '}
              <strong className="font-medium text-slate-800 dark:text-[#e4e4e7]">
                Privacy-First RAG Chatbot
              </strong>{' '}
              that runs on a local LLM. Outside of work, I contribute to open
              source with{' '}
              <strong className="font-medium text-slate-800 dark:text-[#e4e4e7]">
                4 merged pull requests
              </strong>{' '}
              in freeCodeCamp, covering Python workshops and TypeScript/TSX
              curriculum tooling.
            </p>
          </div>
        </AnimateOnScroll>

        {/* Strength cards grid */}
        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {strengths.map((s, i) => (
            <AnimateOnScroll key={s.title} delay={200 + i * 100}>
              <div
                className={`group rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-[#27272a] dark:bg-[#1a1a24] ${s.borderColor}`}
              >
                <div
                  className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${s.accent} text-xl shadow-lg`}
                  style={{ color: 'white', fontSize: '1.3rem' }}
                >
                  {s.icon}
                </div>
                <h3 className="mb-2 text-base font-bold text-slate-900 dark:text-[#e4e4e7]">
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-500 dark:text-[#71717a]">
                  {s.description}
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>

        {/* CTA */}
        <AnimateOnScroll delay={500}>
          <div className="mt-12 flex flex-wrap gap-4">
            <Link
              href="/experience"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#6366f1] to-[#22d3ee] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-500/25"
            >
              View Experience
              <svg
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                />
              </svg>
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-slate-700 transition-all duration-300 hover:-translate-y-1 hover:border-[#6366f1] hover:text-[#6366f1] dark:border-[#27272a] dark:bg-[#1a1a24] dark:text-[#e4e4e7] dark:hover:border-[#6366f1]/50 dark:hover:text-[#22d3ee]"
            >
              View Projects
            </Link>
          </div>
        </AnimateOnScroll>
      </main>
    </div>
  );
}
