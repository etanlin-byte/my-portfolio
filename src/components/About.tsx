import { motion, useReducedMotion } from "framer-motion"
import { skills } from "../data/skills"

/**
 * 关于我：详细介绍与技能列表。
 */
export function About() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="about"
      className="mx-auto max-w-4xl scroll-mt-20 px-4 py-16 sm:px-6"
    >
      <motion.h2
        className="mb-6 text-2xl font-semibold text-white sm:text-3xl"
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.4 }}
      >
        关于我
      </motion.h2>
      <motion.p
        className="mb-8 max-w-2xl text-white/75"
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.4, delay: 0.05 }}
      >
        在这里写一段更详细的介绍：教育背景、工作经历、兴趣方向等。按 AGENTS
        与 PRD 要求保持简洁、便于后续修改。
      </motion.p>
      <ul className="flex flex-wrap gap-2">
        {skills.map((s) => (
          <li
            key={s.name}
            className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-sm text-white/90"
          >
            {s.name}
            {s.category ? (
              <span className="ml-1 text-white/40">· {s.category}</span>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  )
}
