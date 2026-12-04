import { motion } from 'framer-motion'
import { ZooopLogo } from './ZooopLogo'
import { SOCIAL_ICONS } from './SocialIcons'
import { FOCUS_POINTS } from '../data/focusPoints'

const SOCIAL_LINKS = [
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/jonnybyrne',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    href: 'https://www.youtube.com/@jonburn123',
  },
  {
    id: 'email',
    label: 'Email',
    href: 'mailto:jonathanabyrne1@gmail.com',
  },
]

// 履历数据（双语）。英文为译稿，可按需润色。
interface ResumeGroup {
  heading?: string
  logo?: string
  logoImg?: string
  sub?: string
  link?: string
  items?: string[]
  links?: { id: string; label: string; href: string }[]
}
interface ResumeEntry {
  period?: string
  place: string
  role?: string
  logo?: { src: string; alt: string }
  points?: string[]
  stops?: { city: string; note: string }[]
  cover?: { src: string; alt: string; href: string }
  groups?: ResumeGroup[]
}
const RESUME: Record<'en' | 'zh', { title: string; entries: ResumeEntry[] }> = {
  en: {
    title: 'About',
    entries: [
      {
        place: "Where I've Lived",
        role: 'Born in Toronto · Now in Miami',
        logo: { src: 'stickers/sticker-1-leaf.png', alt: 'Maple leaf sticker' },
        stops: [
          { city: 'Toronto', note: 'Born here' },
          { city: 'Los Angeles', note: 'Grew up in Newbury Park' },
          { city: 'New York City', note: 'Six years — NYU, then work' },
          { city: 'Sydney', note: 'Half a year in Australia' },
          { city: 'Tampa', note: 'Medical school' },
          { city: 'Miami', note: 'Residency — home for now' },
        ],
        points: [
          'Couples-matched for residency with his wife Sarah, an EM resident',
        ],
      },
      {
        place: 'Travel',
        role: 'Five continents · 31 of 63 U.S. national parks',
        logo: { src: 'stickers/sticker-2-globe.png', alt: 'Globe sticker' },
        points: [
          'Three months living out of a Jeep on the U.S. West Coast',
          'Backpacked South America end to end',
          'Five continents traveled and photographed',
          'Collects the official brochure from every national park visited — 31 of 63 so far',
          'The parks became Parks World, a true-scale 3D atlas on jonnybyrne.com',
        ],
      },
      {
        place: 'Photography',
        role: 'Freelance photographer',
        logo: { src: 'stickers/sticker-3-camera.png', alt: 'Camera sticker' },
        points: [
          'Events photographer in New York City',
          "Cover photographer for NYU Stern's Social Impact Magazine",
          'Team photographer on commercial shoots abroad — parasailing and sandboarding in Huacachina, Peru',
          'Featured by the Bolivia and Peru tourism boards',
          '500+ photographs sold and licensed to buyers worldwide',
        ],
        groups: [
          {
            heading: 'Jonny Byrne',
            sub: '@jonnybyrne',
            links: SOCIAL_LINKS,
          },
        ],
      },
      {
        place: 'Education',
        role: 'NYU Stern → Nova Southeastern KPCOM',
        logo: { src: 'stickers/sticker-4-cap.png', alt: 'Graduation cap sticker' },
        groups: [
          {
            heading: 'NYU Stern School of Business',
            sub: 'B.S., May 2018',
            items: [
              'Business Computing & Data Science; pre-med track, chemistry minor',
              "Dean's List 2016, 2017 · Study abroad: Sydney, Australia",
            ],
          },
          {
            heading: 'Nova Southeastern — KPCOM',
            sub: 'D.O., May 2025',
            items: [
              'Schreier Family Changing Lives Scholarship',
              'AOA Presidential Leadership Award nominee, 2023',
            ],
          },
        ],
      },
      {
        place: 'Data & Consulting',
        role: 'Healthcare Consulting Analyst',
        logo: { src: 'stickers/sticker-5-chart.png', alt: 'Chart sticker' },
        points: [
          'Healthcare Consulting Analyst, Willis Towers Watson, New York',
          'Helped manage $30M+ healthcare budgets for Fortune 500 clients',
          'Python and VBA models that cut modeling time by 75%',
          'Research assistant, NYU Langone: emergency department data (EMR, Excel, VBA)',
        ],
      },
      {
        place: 'Research & Publications',
        role: 'Papers · Abstracts · Posters',
        logo: { src: 'stickers/sticker-6-book.png', alt: 'Book sticker' },
        groups: [
          {
            heading: 'Peer-Reviewed Papers',
            items: [
              'First author — Training Regimen of an Elite Ultramarathon Runner: the lead-up to the 24-hour world record. International Journal of Sports Physiology and Performance, 2024',
              'First author — How accurately do fitness watches count wheelchair pushes? A systematic review. Cureus, 2023',
              'Effects of COVID-19 on syringe service programs in the United States: a scoping review. Cureus, 2023',
            ],
          },
          {
            heading: 'Published Abstracts',
            items: [
              'Anabolic steroid-induced cardiomyopathy. Journal of Osteopathic Medicine, 2024',
              'Personalized medicine in systemic lupus erythematosus. Journal of Osteopathic Medicine, 2024',
              'Severe heat stroke and end-organ damage. Journal of Osteopathic Medicine, 2024',
              'Research quality of incoming osteopathic medical students. Journal of Osteopathic Medicine, 2023',
            ],
          },
          {
            heading: 'Posters & Presentations',
            items: [
              'Inclusion body myositis: diagnostic challenges and rehab strategies — AAP Annual Meeting, 2024',
              'Transverse myelitis misdiagnosed as Guillain-Barré: the role of IVIG — AOCPMR Mid-Year, 2024',
              'Trends in Medicare reimbursement for interventional pain procedures, 2014–2024 — AOCPMR Mid-Year, 2024',
              'Herpes zoster lumbosacral radiculopathy: early treatment and pain management — ACP Florida, 2024',
              'Stroke history and social determinants of health across all 67 Florida counties — FOMA, 2023',
              'Community health needs in Tampa Bay — Global Surgery Student Alliance, 2024',
              'Fitness-watch wheelchair push counts — 3rd place, SOMA Research Symposium, 2022',
              'Building a disability-inclusive curriculum — Disability Advocacy & Community in Medicine Conference, 2022',
              'Improving continuity of care at the NSU Free Clinic — PCOM, 2022',
              'In progress: systematic reviews on postpartum return to running and backyard ultrarunning; an immune-mediated necrotizing myositis case report',
            ],
          },
        ],
      },
      {
        place: 'Advocacy & Policy',
        role: 'SOMA · AOA',
        logo: { src: 'stickers/sticker-7-megaphone.png', alt: 'Megaphone sticker' },
        groups: [
          {
            heading: 'Leadership',
            items: [
              'President, SOMA chapter at NSU-KPCOM — Golden Tibia Award, best young chapter of the year (2023)',
              'Omega Beta Iota, national political honors society',
              'Social Media Chair, AOCPMR (national)',
            ],
          },
          {
            heading: 'Policy — resolutions adopted by SOMA & the AOA',
            items: [
              'Support for long-COVID research',
              'Parental leave for medical students',
              'Functional language in technical standards for students with disabilities',
              'Over-the-counter oral contraceptive access (AOA policy)',
              'Emergency contraception education in osteopathic training',
              'Amending the AOA policy on "relapse" language',
            ],
          },
        ],
      },
      {
        place: 'Physician',
        role: 'PM&R Resident, PGY-2 · Memorial Healthcare System',
        logo: { src: 'stickers/sticker-8-steth.png', alt: 'Stethoscope sticker' },
        points: [
          'Current PM&R resident physician (PGY-2) in Miami',
          'Focus: neurorehabilitation, spinal cord injury, gait and recovery, pain medicine, sports medicine',
        ],
        groups: [
          {
            heading: 'Also: founder & author of data-driven visual essays on rehabilitation medicine',
            items: [
              '53 interactive essays that explain rehab with data and visuals',
              'Read them at thepmrfiles.org',
            ],
          },
        ],
      },
      {
        place: 'Frozen Pint',
        role: 'Published author',
        logo: { src: 'stickers/sticker-9-pint.png', alt: 'Ice cream pint sticker' },
        points: [
          'Ninja Creami cookbook: 100+ recipes, all under 500 calories',
          'Paperback on Amazon, 2nd edition (2026)',
        ],
        cover: { src: 'works/covers/frozen-pint.jpg', alt: 'Frozen Pint cookbook cover', href: 'https://www.amazon.com/dp/B0HP1NGPGQ' },
        groups: [
          {
            heading: 'Frozen Pint on Amazon',
            link: 'https://www.amazon.com/dp/B0HP1NGPGQ',
          },
        ],
      },
      {
        place: 'Runner & Ultrarunner',
        role: 'Ultramarathoner',
        logo: { src: 'stickers/sticker-10-shoe.png', alt: 'Running shoe sticker' },
        points: [
          '54.17 miles at the Last of the Felascans backyard ultra (2026)',
          'Tied 2nd place, 6-hour race (2026)',
          '2nd in age group, top 10 overall — Clearwater Distance Classic 50K (2023)',
          '3 marathons, 14 half marathons',
          'NCAA Division III cross-country, NYU',
        ],
      },
    ],
  },
  zh: {
    title: 'About',
    entries: [
      {
        place: "Where I've Lived",
        role: 'Born in Toronto · Now in Miami',
        logo: { src: 'stickers/sticker-1-leaf.png', alt: 'Maple leaf sticker' },
        stops: [
          { city: 'Toronto', note: 'Born here' },
          { city: 'Los Angeles', note: 'Grew up in Newbury Park' },
          { city: 'New York City', note: 'Six years — NYU, then work' },
          { city: 'Sydney', note: 'Half a year in Australia' },
          { city: 'Tampa', note: 'Medical school' },
          { city: 'Miami', note: 'Residency — home for now' },
        ],
        points: [
          'Couples-matched for residency with his wife Sarah, an EM resident',
        ],
      },
      {
        place: 'Travel',
        role: 'Five continents · 31 of 63 U.S. national parks',
        logo: { src: 'stickers/sticker-2-globe.png', alt: 'Globe sticker' },
        points: [
          'Three months living out of a Jeep on the U.S. West Coast',
          'Backpacked South America end to end',
          'Five continents traveled and photographed',
          'Collects the official brochure from every national park visited — 31 of 63 so far',
          'The parks became Parks World, a true-scale 3D atlas on jonnybyrne.com',
        ],
      },
      {
        place: 'Photography',
        role: 'Freelance photographer',
        logo: { src: 'stickers/sticker-3-camera.png', alt: 'Camera sticker' },
        points: [
          'Events photographer in New York City',
          "Cover photographer for NYU Stern's Social Impact Magazine",
          'Team photographer on commercial shoots abroad — parasailing and sandboarding in Huacachina, Peru',
          'Featured by the Bolivia and Peru tourism boards',
          '500+ photographs sold and licensed to buyers worldwide',
        ],
        groups: [
          {
            heading: 'Jonny Byrne',
            sub: '@jonnybyrne',
            links: SOCIAL_LINKS,
          },
        ],
      },
      {
        place: 'Education',
        role: 'NYU Stern → Nova Southeastern KPCOM',
        logo: { src: 'stickers/sticker-4-cap.png', alt: 'Graduation cap sticker' },
        groups: [
          {
            heading: 'NYU Stern School of Business',
            sub: 'B.S., May 2018',
            items: [
              'Business Computing & Data Science; pre-med track, chemistry minor',
              "Dean's List 2016, 2017 · Study abroad: Sydney, Australia",
            ],
          },
          {
            heading: 'Nova Southeastern — KPCOM',
            sub: 'D.O., May 2025',
            items: [
              'Schreier Family Changing Lives Scholarship',
              'AOA Presidential Leadership Award nominee, 2023',
            ],
          },
        ],
      },
      {
        place: 'Data & Consulting',
        role: 'Healthcare Consulting Analyst',
        logo: { src: 'stickers/sticker-5-chart.png', alt: 'Chart sticker' },
        points: [
          'Healthcare Consulting Analyst, Willis Towers Watson, New York',
          'Helped manage $30M+ healthcare budgets for Fortune 500 clients',
          'Python and VBA models that cut modeling time by 75%',
          'Research assistant, NYU Langone: emergency department data (EMR, Excel, VBA)',
        ],
      },
      {
        place: 'Research & Publications',
        role: 'Papers · Abstracts · Posters',
        logo: { src: 'stickers/sticker-6-book.png', alt: 'Book sticker' },
        groups: [
          {
            heading: 'Peer-Reviewed Papers',
            items: [
              'First author — Training Regimen of an Elite Ultramarathon Runner: the lead-up to the 24-hour world record. International Journal of Sports Physiology and Performance, 2024',
              'First author — How accurately do fitness watches count wheelchair pushes? A systematic review. Cureus, 2023',
              'Effects of COVID-19 on syringe service programs in the United States: a scoping review. Cureus, 2023',
            ],
          },
          {
            heading: 'Published Abstracts',
            items: [
              'Anabolic steroid-induced cardiomyopathy. Journal of Osteopathic Medicine, 2024',
              'Personalized medicine in systemic lupus erythematosus. Journal of Osteopathic Medicine, 2024',
              'Severe heat stroke and end-organ damage. Journal of Osteopathic Medicine, 2024',
              'Research quality of incoming osteopathic medical students. Journal of Osteopathic Medicine, 2023',
            ],
          },
          {
            heading: 'Posters & Presentations',
            items: [
              'Inclusion body myositis: diagnostic challenges and rehab strategies — AAP Annual Meeting, 2024',
              'Transverse myelitis misdiagnosed as Guillain-Barré: the role of IVIG — AOCPMR Mid-Year, 2024',
              'Trends in Medicare reimbursement for interventional pain procedures, 2014–2024 — AOCPMR Mid-Year, 2024',
              'Herpes zoster lumbosacral radiculopathy: early treatment and pain management — ACP Florida, 2024',
              'Stroke history and social determinants of health across all 67 Florida counties — FOMA, 2023',
              'Community health needs in Tampa Bay — Global Surgery Student Alliance, 2024',
              'Fitness-watch wheelchair push counts — 3rd place, SOMA Research Symposium, 2022',
              'Building a disability-inclusive curriculum — Disability Advocacy & Community in Medicine Conference, 2022',
              'Improving continuity of care at the NSU Free Clinic — PCOM, 2022',
              'In progress: systematic reviews on postpartum return to running and backyard ultrarunning; an immune-mediated necrotizing myositis case report',
            ],
          },
        ],
      },
      {
        place: 'Advocacy & Policy',
        role: 'SOMA · AOA',
        logo: { src: 'stickers/sticker-7-megaphone.png', alt: 'Megaphone sticker' },
        groups: [
          {
            heading: 'Leadership',
            items: [
              'President, SOMA chapter at NSU-KPCOM — Golden Tibia Award, best young chapter of the year (2023)',
              'Omega Beta Iota, national political honors society',
              'Social Media Chair, AOCPMR (national)',
            ],
          },
          {
            heading: 'Policy — resolutions adopted by SOMA & the AOA',
            items: [
              'Support for long-COVID research',
              'Parental leave for medical students',
              'Functional language in technical standards for students with disabilities',
              'Over-the-counter oral contraceptive access (AOA policy)',
              'Emergency contraception education in osteopathic training',
              'Amending the AOA policy on "relapse" language',
            ],
          },
        ],
      },
      {
        place: 'Physician',
        role: 'PM&R Resident, PGY-2 · Memorial Healthcare System',
        logo: { src: 'stickers/sticker-8-steth.png', alt: 'Stethoscope sticker' },
        points: [
          'Current PM&R resident physician (PGY-2) in Miami',
          'Focus: neurorehabilitation, spinal cord injury, gait and recovery, pain medicine, sports medicine',
        ],
        groups: [
          {
            heading: 'Also: founder & author of data-driven visual essays on rehabilitation medicine',
            items: [
              '53 interactive essays that explain rehab with data and visuals',
              'Read them at thepmrfiles.org',
            ],
          },
        ],
      },
      {
        place: 'Frozen Pint',
        role: 'Published author',
        logo: { src: 'stickers/sticker-9-pint.png', alt: 'Ice cream pint sticker' },
        points: [
          'Ninja Creami cookbook: 100+ recipes, all under 500 calories',
          'Paperback on Amazon, 2nd edition (2026)',
        ],
        cover: { src: 'works/covers/frozen-pint.jpg', alt: 'Frozen Pint cookbook cover', href: 'https://www.amazon.com/dp/B0HP1NGPGQ' },
        groups: [
          {
            heading: 'Frozen Pint on Amazon',
            link: 'https://www.amazon.com/dp/B0HP1NGPGQ',
          },
        ],
      },
      {
        place: 'Runner & Ultrarunner',
        role: 'Ultramarathoner',
        logo: { src: 'stickers/sticker-10-shoe.png', alt: 'Running shoe sticker' },
        points: [
          '54.17 miles at the Last of the Felascans backyard ultra (2026)',
          'Tied 2nd place, 6-hour race (2026)',
          '2nd in age group, top 10 overall — Clearwater Distance Classic 50K (2023)',
          '3 marathons, 14 half marathons',
          'NCAA Division III cross-country, NYU',
        ],
      },
    ],
  },
}

// 履历条目依次对应 glb 里的聚焦锚点（相机停靠点），顺序须与 entries 一致。
// 名单是唯一真源，见 data/focusPoints.ts（Scene.tsx 也从那里取）。
const POINT_ORDER = FOCUS_POINTS

const EASE = [0.22, 1, 0.36, 1]
const containerV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
}
const itemV = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
}

function Group({ group }: { group: ResumeGroup }) {
  const heading =
    group.logo === 'zooop' ? (
      <a
        className="zooop-logo-link"
        href={group.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="ZOOOP"
      >
        <ZooopLogo className="zooop-logo" animated />
      </a>
    ) : group.link ? (
      <a className="about-link" href={group.link} target="_blank" rel="noopener noreferrer">
        {group.heading}
      </a>
    ) : (
      <span>{group.heading}</span>
    )

  return (
    <motion.div className="tl-group" variants={itemV}>
      <div className="tl-group-head">
        {group.logoImg && (
          <span className="tl-group-logo">
            <img src={group.logoImg} alt={group.heading || ''} loading="lazy" />
          </span>
        )}
        {heading}
        {group.sub && <span className="tl-group-sub">{group.sub}</span>}
      </div>
      {group.items && (
        <ul className="tl-points">
          {group.items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ul>
      )}
      {group.links && (
        <div className="tl-logos">
          {group.links.map((l) => {
            const Icon = SOCIAL_ICONS[l.id as keyof typeof SOCIAL_ICONS]
            return (
              <a
                key={l.id}
                className="tl-logo"
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={l.label}
                title={l.label}
              >
                <Icon />
              </a>
            )
          })}
        </div>
      )}
    </motion.div>
  )
}

function Entry({ entry, index }: { entry: ResumeEntry; index: number }) {
  return (
    <motion.div
      className="tl-entry"
      data-point={POINT_ORDER[index]}
      variants={containerV}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-12% 0px -12% 0px' }}
    >
      <motion.span className="tl-dot" variants={itemV} aria-hidden="true" />
      {/* tl-body 包住文字内容（点保持在外做时间轴标记）：移动端可给它加卡片衬底，
          且它紧贴内容高度，不含 tl-entry 用于排布的大 padding。
          用普通 div（非 motion）：framer 变体经 React context 穿透它，叶子元素仍是
          tl-entry 的直接 stagger 子级，入场动画与包裹前完全一致。 */}
      <div className="tl-body">
        <motion.div className="tl-head" variants={itemV}>
          {entry.logo && (
            <span className="tl-logo-chip">
              <img src={entry.logo.src} alt={entry.logo.alt} loading="lazy" />
            </span>
          )}
          <h3 className="tl-place">{entry.place}</h3>
        </motion.div>
        {entry.role && (
          <motion.div className="tl-role" variants={itemV}>
            {entry.role}
          </motion.div>
        )}
        {entry.stops && (
          <motion.ol className="tl-stops" variants={itemV}>
            {entry.stops.map((s, i) => (
              <li key={i} className="tl-stop">
                <span className="tl-stop-dot" aria-hidden="true" />
                <span className="tl-stop-city">{s.city}</span>
                <span className="tl-stop-note">{s.note}</span>
              </li>
            ))}
          </motion.ol>
        )}
        {entry.points && (
          <motion.ul className="tl-points" variants={itemV}>
            {entry.points.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </motion.ul>
        )}
        {entry.cover && (
          <motion.a
            className="tl-cover"
            variants={itemV}
            href={entry.cover.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={entry.cover.src} alt={entry.cover.alt} loading="lazy" />
          </motion.a>
        )}
        {entry.groups && entry.groups.map((g, i) => <Group key={i} group={g} />)}
      </div>
    </motion.div>
  )
}

export default function Resume({ lang }: { lang: 'en' | 'zh' }) {
  const data = RESUME[lang]
  return (
    <section className="resume" lang={lang}>
      <motion.h2
        className="resume-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        {data.title}
      </motion.h2>
      <div className="timeline">
        {data.entries.map((e, i) => (
          <Entry key={i} entry={e} index={i} />
        ))}
      </div>
    </section>
  )
}
