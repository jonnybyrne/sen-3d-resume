// 作品集数据（双语）。5 大板块 → 点击展开作品详情。
// 纯数据驱动：增删板块 / 作品只改本文件，Works.jsx 仅负责渲染。
//
// 板块字段：
//   id        唯一标识（用于 framer layoutId 共享元素动画）
//   no        编号 '01'…'05'
//   title     板块标题
//   tagline   索引行右侧一句话
//   items[]   扁平作品列表：{ name, meta?, tags?, link? }
//             点击 item 弹出全屏详情，可补充可选媒体/文案字段：
//             { image?, video?, year?, desc? }（缺省时媒体用占位、简介回退 meta/标签）
//   groups[]  分组作品（与 items 二选一）：{ heading, items: string[] }
//   awards[]  奖项 chip（可选）
//   footer    底部技术/备注一行（可选）

export interface WorkListItem {
  name: string
  meta?: string
  tags?: string[]
  link?: string
  slug?: string
}

export interface WorkGroup {
  heading: string
  items: string[]
}

export interface WorkSection {
  id: string
  no: string
  title: string
  tagline: string
  items?: WorkListItem[]
  groups?: WorkGroup[]
  awards?: string[]
  footer?: string
}

export interface WorksLang {
  title: string
  closeLabel: string
  openLabel: string
  hint: string
  awardsLabel: string
  visitLabel: string
  detailPlaceholder: string
  phImageLabel: string
  phButtonLabel: string
  countLabel: (n: number) => string
  sections: WorkSection[]
}

export const WORKS: Record<'zh' | 'en', WorksLang> = {
  zh: {
    title: 'Works',
    closeLabel: 'Back',
    openLabel: 'Open',
    hint: 'Keep scrolling',
    awardsLabel: 'Awards',
    visitLabel: 'Visit',
    detailPlaceholder: 'Details coming soon.',
    phImageLabel: 'Image / Video',
    phButtonLabel: 'Visit',
    countLabel: (n) => `${n} works`,
    sections: [
      {
        id: 'photo',
        no: '01',
        title: 'Photography',
        tagline: 'The world is bigger than the itinerary',
        items: [
          { name: 'jonnybyrne.com', meta: '87 galleries · 1,055 photographs · 26 park galleries', link: 'https://jonnybyrne.com' },
          { name: 'Parks World', meta: 'The park galleries as a true-scale interactive 3D atlas', link: 'https://jonnybyrne.com/parks-world' },
          { name: 'Parks Passport', meta: '31 of 63 U.S. national parks visited, brochures collected', link: 'https://jonnybyrne.com/parks-passport' },
        ],
        footer: 'Sony a7R II · 14mm / 25mm / 50mm primes · 70–300mm',
      },
      {
        id: 'pmr',
        no: '02',
        title: 'The PM&R Files',
        tagline: 'PM&R, explained by the numbers',
        items: [
          { name: 'thepmrfiles.org', meta: '53 interactive, data-driven visual essays on rehabilitation medicine', link: 'https://thepmrfiles.org' },
          { name: '@thepmrfiles', meta: 'One rehab idea per reel', link: 'https://www.instagram.com/thepmrfiles' },
        ],
      },
      {
        id: 'frozen-pint',
        no: '03',
        title: 'Frozen Pint',
        tagline: 'A Ninja Creami cookbook: 100+ recipes, all under 500 calories',
        items: [
          { name: 'Frozen Pint · 2nd Edition', meta: 'Paperback, live on Amazon', link: 'https://frozen-pint.pages.dev' },
        ],
      },
      {
        id: 'research',
        no: '04',
        title: 'Research',
        tagline: 'Manuscripts and reviews',
        items: [
          { name: 'Backyard Ultra Study', meta: 'What the data says about going one more lap' },
          { name: 'Postpartum Return to Running', meta: 'A systematic review, submission-ready' },
          { name: 'IMNM Case Report', meta: 'Seronegative immune-mediated necrotizing myositis after heart transplant' },
        ],
      },
    ],
  },
  en: {
    title: 'Works',
    closeLabel: 'Back',
    openLabel: 'Open',
    hint: 'Keep scrolling',
    awardsLabel: 'Awards',
    visitLabel: 'Visit',
    detailPlaceholder: 'Details coming soon.',
    phImageLabel: 'Image / Video',
    phButtonLabel: 'Visit',
    countLabel: (n) => `${n} works`,
    sections: [
      {
        id: 'photo',
        no: '01',
        title: 'Photography',
        tagline: 'The world is bigger than the itinerary',
        items: [
          { name: 'jonnybyrne.com', meta: '87 galleries · 1,055 photographs · 26 park galleries', link: 'https://jonnybyrne.com' },
          { name: 'Parks World', meta: 'The park galleries as a true-scale interactive 3D atlas', link: 'https://jonnybyrne.com/parks-world' },
          { name: 'Parks Passport', meta: '31 of 63 U.S. national parks visited, brochures collected', link: 'https://jonnybyrne.com/parks-passport' },
        ],
        footer: 'Sony a7R II · 14mm / 25mm / 50mm primes · 70–300mm',
      },
      {
        id: 'pmr',
        no: '02',
        title: 'The PM&R Files',
        tagline: 'PM&R, explained by the numbers',
        items: [
          { name: 'thepmrfiles.org', meta: '53 interactive, data-driven visual essays on rehabilitation medicine', link: 'https://thepmrfiles.org' },
          { name: '@thepmrfiles', meta: 'One rehab idea per reel', link: 'https://www.instagram.com/thepmrfiles' },
        ],
      },
      {
        id: 'frozen-pint',
        no: '03',
        title: 'Frozen Pint',
        tagline: 'A Ninja Creami cookbook: 100+ recipes, all under 500 calories',
        items: [
          { name: 'Frozen Pint · 2nd Edition', meta: 'Paperback, live on Amazon', link: 'https://frozen-pint.pages.dev' },
        ],
      },
      {
        id: 'research',
        no: '04',
        title: 'Research',
        tagline: 'Manuscripts and reviews',
        items: [
          { name: 'Backyard Ultra Study', meta: 'What the data says about going one more lap' },
          { name: 'Postpartum Return to Running', meta: 'A systematic review, submission-ready' },
          { name: 'IMNM Case Report', meta: 'Seronegative immune-mediated necrotizing myositis after heart transplant' },
        ],
      },
    ],
  },
}

// 板块配图（横向画廊每张卡片左侧的整高封面）。放到 public/works/covers/ 下。
// 缺图时左栏用大编号渐变占位，放入图片后自动点亮。
export const SECTION_COVERS: Record<string, string> = {
  photo: `${import.meta.env.BASE_URL}works/covers/photo.jpg`,
  pmr: `${import.meta.env.BASE_URL}works/covers/pmr.jpg`,
  'frozen-pint': `${import.meta.env.BASE_URL}works/covers/frozen-pint.jpg`,
  research: `${import.meta.env.BASE_URL}works/covers/research.jpg`,
}

// 统计一个板块的作品数（items 或 groups 求和），用于索引行 hover 显示
export function sectionCount(section: WorkSection): number {
  if (section.items) return section.items.length
  if (section.groups) return section.groups.reduce((n, g) => n + g.items.length, 0)
  return 0
}
