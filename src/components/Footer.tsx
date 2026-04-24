/**
 * 页脚版权信息。
 */
export function Footer() {
  return (
    <footer className="border-t border-white/10 py-8 text-center text-sm text-white/50">
      <p>© {new Date().getFullYear()} 你的名字. All rights reserved.</p>
    </footer>
  )
}
