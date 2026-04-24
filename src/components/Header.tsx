/**
 * 顶部导航：锚点跳转至各区块。
 */
const nav = [
  { id: "hero", label: "首页" },
  { id: "about", label: "关于我" },
  { id: "projects", label: "项目" },
  { id: "contact", label: "联系" },
] as const

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0a0a0a]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a
          href="#hero"
          className="bg-gradient-to-r from-violet-400 to-fuchsia-500 bg-clip-text text-lg font-semibold text-transparent"
        >
          Portfolio
        </a>
        <nav className="flex flex-wrap items-center justify-end gap-1 text-sm sm:gap-3">
          {nav.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className="rounded-md px-2 py-1 text-white/80 transition hover:bg-white/5 hover:text-white"
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
