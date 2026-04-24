/**
 * 技能数据：在数组中追加即可。
 */
export interface Skill {
  name: string
  /** 可选分组，用于展示时分组 */
  category?: string
}

export const skills: Skill[] = [
  { name: "TypeScript", category: "语言" },
  { name: "React", category: "前端" },
  { name: "Node.js", category: "运行时" },
]
