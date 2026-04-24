/**
 * 项目数据：在数组中追加即可；图片建议放在 public/ 下并用绝对路径引用。
 */
export interface Project {
  id: string
  title: string
  description: string
  /** 截图 URL（public 资源或外链） */
  image: string
  stack: string[]
  link: string
}

export const projects: Project[] = [
  {
    id: "sample",
    title: "很厉害的项目",
    description: "我在测试做一个个人作品网页。",
    image: "https://placehold.co/800x500/1a1a1a/888888?text=Screenshot",
    stack: ["React", "TypeScript", "Vite"],
    link: "https://github.com",
  },
  {
    id: "sample-2",
    title: "不怎么厉害的项目",
    description: "可继续添加 `projects` 数组项以展示更多作品。",
    image: "https://placehold.co/800x500/0f0f12/a78bfa?text=App",
    stack: ["Node.js", "Tailwind CSS"],
    link: "https://github.com",
  },
]
