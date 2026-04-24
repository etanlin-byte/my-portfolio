import { motion, useReducedMotion } from "framer-motion"
import { projects, type Project } from "../data/projects"

/** 单张项目卡片：截图、标题、描述、技术栈标签、外链 */
function ProjectCard({ project, index, reduceMotion }: ProjectCardProps) {
  const { id, title, description, image, stack, link } = project

  return (
    <motion.li
      layout
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-4%" }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] shadow-[0_0_0_1px_rgba(255,255,255,0.03)] transition hover:border-violet-500/35 hover:shadow-[0_20px_40px_-20px_rgba(139,92,246,0.25)]"
    >
      <a
        href={link}
        target="_blank"
        rel="noreferrer"
        className="flex h-full min-h-0 flex-col outline-none focus-visible:ring-2 focus-visible:ring-violet-500/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a]"
        aria-label={`${title} — 打开项目链接`}
      >
        {/* 截图 */}
        <div className="relative aspect-[8/5] w-full shrink-0 overflow-hidden bg-white/[0.04]">
          <img
            src={image}
            alt={`${title} 项目截图`}
            width={800}
            height={500}
            sizes="(max-width: 768px) 100vw, 50vw"
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-[1.04]"
            decoding="async"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/50 via-transparent to-transparent opacity-0 transition group-hover:opacity-100"
            aria-hidden
          />
        </div>

        <div className="flex min-h-0 flex-1 flex-col gap-3 p-4 sm:p-5">
          <h3 className="text-lg font-semibold leading-snug text-white group-hover:text-violet-200/95">
            {title}
          </h3>
          <p className="line-clamp-3 flex-1 text-sm leading-relaxed text-white/70">
            {description}
          </p>

          {/* 技术栈标签 */}
          <ul
            className="flex flex-wrap gap-1.5 pt-1"
            aria-label="技术栈"
          >
            {stack.map((tech) => (
              <li key={`${id}-${tech}`}>
                <span className="inline-flex items-center rounded-md border border-violet-500/25 bg-violet-500/10 px-2 py-0.5 text-xs font-medium text-violet-200/95">
                  {tech}
                </span>
              </li>
            ))}
          </ul>

          <span className="text-sm font-medium text-fuchsia-400/95 transition group-hover:text-fuchsia-300">
            查看项目 <span aria-hidden>→</span>
          </span>
        </div>
      </a>
    </motion.li>
  )
}

type ProjectCardProps = {
  project: Project
  index: number
  reduceMotion: boolean | null
}

/**
 * 项目列表：多列网格，每卡含截图、标题、描述与技术栈标签。
 */
export function Projects() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="projects"
      className="mx-auto max-w-4xl scroll-mt-20 px-4 py-16 sm:px-6"
    >
      <motion.h2
        className="mb-2 text-2xl font-semibold text-white sm:text-3xl"
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.4 }}
      >
        项目
      </motion.h2>
      <motion.p
        className="mb-8 max-w-2xl text-sm text-white/60"
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.35, delay: 0.05 }}
      >
        精选作品与 side project，点击卡片可跳转详情或仓库。
      </motion.p>

      {projects.length === 0 ? (
        <p className="rounded-xl border border-dashed border-white/15 p-8 text-center text-white/50">
          暂无项目，请在 <code className="text-violet-300/90">data/projects.ts</code> 中补充。
        </p>
      ) : (
        <ul className="grid list-none gap-6 sm:grid-cols-1 md:grid-cols-2 md:gap-8">
          {projects.map((p, i) => (
            <ProjectCard
              key={p.id}
              project={p}
              index={i}
              reduceMotion={reduceMotion}
            />
          ))}
        </ul>
      )}
    </section>
  )
}
