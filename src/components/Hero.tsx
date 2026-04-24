import { motion, useReducedMotion } from "framer-motion"
import { HERO_AVATAR_ALT, HERO_AVATAR_SRC } from "../data/hero"

/** 大标题、简介、头像；深色主题 + 紫粉渐变强调 */
export function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-white/[0.06] scroll-mt-20"
    >
      {/* 深色区：径向光晕，不抢主内容 */}
      <div
        className="pointer-events-none absolute inset-0 bg-[#0a0a0a]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[min(100%,720px)] -translate-x-1/2 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(139,92,246,0.22),transparent_65%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent"
        aria-hidden
      />

      <div className="relative mx-auto max-w-4xl px-4 pt-14 pb-20 sm:px-6 sm:pt-20 sm:pb-28">
        <div className="flex flex-col items-center gap-10 text-center sm:flex-row sm:items-center sm:gap-12 sm:text-left">
          {/* 头像：渐变描边 + 内阴影，深色中突出 */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
            animate={reduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="shrink-0"
          >
            <div className="rounded-3xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-violet-600 p-[3px] shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_24px_48px_-12px_rgba(139,92,246,0.35)]">
              <div className="overflow-hidden rounded-[21px] bg-[#0a0a0a] p-0.5">
                <img
                  src={HERO_AVATAR_SRC}
                  width={176}
                  height={176}
                  alt={HERO_AVATAR_ALT}
                  className="h-40 w-40 rounded-2xl object-cover sm:h-44 sm:w-44"
                  loading="eager"
                />
              </div>
            </div>
          </motion.div>

          <div className="min-w-0 flex-1 space-y-5">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-2"
            >
              <p className="text-sm font-medium tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-violet-300 to-fuchsia-300">
                你好，欢迎来到我的主页
              </p>
              <h1 className="text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl md:text-5xl lg:text-[3.25rem]">
                我是{" "}
                <span className="bg-gradient-to-r from-violet-300 via-fuchsia-400 to-violet-400 bg-clip-text text-transparent">
                  你的名字
                </span>
              </h1>
              <div
                className="mx-auto h-1 w-20 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 sm:mx-0"
                aria-hidden
              />
            </motion.div>

            <motion.p
              className="mx-auto max-w-xl text-base leading-relaxed text-white/75 sm:mx-0 sm:text-lg"
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              全栈 / 前端开发者，专注简洁产品与良好体验。用一两句话写清你的方向、
              当前关注点或想传达的个人标签。
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  )
}
