import { motion, useReducedMotion } from "framer-motion"

const links = [
  { label: "邮箱", href: "mailto:you@example.com" },
  { label: "GitHub", href: "https://github.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com" },
] as const

/**
 * 联系方式：可点击的邮箱与外链。
 */
export function Contact() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="contact"
      className="mx-auto max-w-4xl scroll-mt-20 px-4 py-16 sm:px-6"
    >
      <motion.h2
        className="mb-6 text-2xl font-semibold text-white sm:text-3xl"
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.4 }}
      >
        联系
      </motion.h2>
      <ul className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {links.map((item) => (
          <li key={item.label}>
            <a
              href={item.href}
              target={item.href.startsWith("mailto:") ? undefined : "_blank"}
              rel={item.href.startsWith("mailto:") ? undefined : "noreferrer"}
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-white/90 transition hover:border-violet-500/50 hover:bg-white/10"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
