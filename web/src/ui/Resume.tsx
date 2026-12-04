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
  period: string
  place: string
  role?: string
  logo?: { src: string; alt: string }
  points?: string[]
  groups?: ResumeGroup[]
}
const RESUME: Record<'en' | 'zh', { title: string; entries: ResumeEntry[] }> = {
  en: {
    title: 'Résumé',
    entries: [
      {
        period: '2014 – 2025',
        place: 'Education',
        role: 'NYU Stern → Nova Southeastern KPCOM',
        groups: [
          {
            heading: 'Nova Southeastern — KPCOM',
            sub: 'D.O., May 2025',
            items: [
              'Schreier Family Changing Lives Scholarship',
              'AOA Presidential Leadership Award nominee, 2023',
              'Omega Beta Iota, national political honors society',
            ],
          },
          {
            heading: 'NYU Stern School of Business',
            sub: 'B.S., May 2018',
            items: [
              'Business Computing & Data Science; pre-med track, chemistry minor',
              "Dean's List 2016, 2017 · Study abroad: Sydney, Australia",
            ],
          },
          {
            heading: 'Leadership',
            items: [
              'President, SOMA chapter — Golden Tibia Award, best young chapter of the year (2023)',
              'Social Media Chair, AOCPMR (national)',
              'Co-founder, NSU PM&R Interest Group',
              'Legislative Liaison, Council of Student Government Presidents',
            ],
          },
          {
            heading: 'The Data Thread',
            items: [
              'Data science degree at NYU Stern',
              'Research assistant, NYU Langone: emergency department data (EMR, Excel, VBA)',
              'Healthcare consulting analyst, Willis Towers Watson — Python and VBA models cut modeling time 75%; $30M+ client budgets',
              'Now in medicine: The PM&R Files, 53 data-driven visual essays on rehab',
            ],
          },
        ],
      },
      {
        period: '2021 – Now',
        place: 'Research & Publications',
        role: 'Papers · Abstracts · Policy',
        points: [
          '3 peer-reviewed papers: International Journal of Sports Physiology and Performance (2024), Cureus (2023)',
          'First author on the training behind the 24-hour ultrarunning world record, and on how accurately fitness watches count wheelchair pushes',
          '4 published abstracts; 15+ poster and oral presentations (AAP, AOCPMR, OMED)',
          '8 medical policy resolutions adopted by SOMA and the AOA',
          'In progress: systematic reviews on postpartum return to running and backyard ultrarunning; an IMNM case report',
        ],
      },
      {
        period: '2020 – 2025',
        place: 'The Road to PM&R',
        role: 'Clinics · Volunteering · Patients',
        points: [
          'Physical therapy aide: Performance Therapy Center and Body Logic Clinic',
          'Therapy volunteer, Stay In Step Brain & Spinal Cord Injury Recovery Center',
          'Adaptive sports volunteer, Wounded Warriors',
          'Medical volunteer, Special Olympics Florida',
        ],
      },
      {
        period: '2025 – Now',
        place: 'Memorial Healthcare System · Florida',
        role: 'PM&R Resident Physician, PGY-2',
        points: [
          'Focus: neurorehabilitation, spinal cord injury, gait and recovery',
          'Member: AAPM&R, Association of Academic Physiatrists, AOCPMR, FSPMR',
        ],
      },
      {
        period: '2026 – Now',
        place: 'The PM&R Files',
        role: 'Creator',
        points: [
          '53 data-driven visual essays on rehabilitation medicine',
          'Rehab, explained by the numbers — read them at thepmrfiles.org',
        ],
      },
      {
        period: '2016 – Now',
        place: 'Freelance Photographer',
        role: 'Travel · Wildlife · Events',
        points: [
          '500+ photographs licensed to buyers worldwide',
          'Featured by the Bolivia and Peru tourism boards',
          'Photography published on 30+ sites; shot on a Sony a7R II',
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
        period: '2026',
        place: 'Frozen Pint',
        role: 'Published author',
        points: [
          'Ninja Creami cookbook: 100+ recipes, all under 500 calories',
          'Paperback on Amazon, 2nd edition (2026)',
        ],
      },
      {
        period: '2021 – Now',
        place: 'U.S. National Parks',
        role: '31 of 63 visited',
        points: [
          'Collects the official brochure from every park he visits',
          'The visits became Parks World, a true-scale 3D atlas on his site',
        ],
      },
      {
        period: '2013 – Now',
        place: 'Five Continents',
        role: 'North America · South America · Europe · Asia · Oceania',
        points: [
          'Backpacked South America end to end',
          'Three months living out of a Jeep on the U.S. West Coast',
          'Half a year in Sydney; six years in New York City',
        ],
      },
      {
        period: '2014 – Now',
        place: 'Runner & Ultrarunner',
        role: 'NCAA cross-country to 54-mile ultras',
        points: [
          'Marathon best 3:03, Honolulu · 3 marathons, 14 half marathons',
          '54.17 miles at the Last of the Felascans backyard ultra (2026)',
          'Clearwater Distance Classic 50K: 2nd in age group, top 10 overall (2023)',
          'NCAA Division III cross-country, NYU',
        ],
      },
      {
        period: 'Toronto → Hollywood, FL',
        place: 'Canadian, Based in Florida',
        role: 'Toronto · Los Angeles · New York · Tampa',
        points: [
          'Born in Toronto, raised in Los Angeles',
          'Medical school in Tampa; residency in South Florida',
          'Couples-matched with his wife Sarah, an EM resident',
        ],
      },
    ],
  },
  zh: {
    title: 'Résumé',
    entries: [
      {
        period: '2014 – 2025',
        place: 'Education',
        role: 'NYU Stern → Nova Southeastern KPCOM',
        groups: [
          {
            heading: 'Nova Southeastern — KPCOM',
            sub: 'D.O., May 2025',
            items: [
              'Schreier Family Changing Lives Scholarship',
              'AOA Presidential Leadership Award nominee, 2023',
              'Omega Beta Iota, national political honors society',
            ],
          },
          {
            heading: 'NYU Stern School of Business',
            sub: 'B.S., May 2018',
            items: [
              'Business Computing & Data Science; pre-med track, chemistry minor',
              "Dean's List 2016, 2017 · Study abroad: Sydney, Australia",
            ],
          },
          {
            heading: 'Leadership',
            items: [
              'President, SOMA chapter — Golden Tibia Award, best young chapter of the year (2023)',
              'Social Media Chair, AOCPMR (national)',
              'Co-founder, NSU PM&R Interest Group',
              'Legislative Liaison, Council of Student Government Presidents',
            ],
          },
          {
            heading: 'The Data Thread',
            items: [
              'Data science degree at NYU Stern',
              'Research assistant, NYU Langone: emergency department data (EMR, Excel, VBA)',
              'Healthcare consulting analyst, Willis Towers Watson — Python and VBA models cut modeling time 75%; $30M+ client budgets',
              'Now in medicine: The PM&R Files, 53 data-driven visual essays on rehab',
            ],
          },
        ],
      },
      {
        period: '2021 – Now',
        place: 'Research & Publications',
        role: 'Papers · Abstracts · Policy',
        points: [
          '3 peer-reviewed papers: International Journal of Sports Physiology and Performance (2024), Cureus (2023)',
          'First author on the training behind the 24-hour ultrarunning world record, and on how accurately fitness watches count wheelchair pushes',
          '4 published abstracts; 15+ poster and oral presentations (AAP, AOCPMR, OMED)',
          '8 medical policy resolutions adopted by SOMA and the AOA',
          'In progress: systematic reviews on postpartum return to running and backyard ultrarunning; an IMNM case report',
        ],
      },
      {
        period: '2020 – 2025',
        place: 'The Road to PM&R',
        role: 'Clinics · Volunteering · Patients',
        points: [
          'Physical therapy aide: Performance Therapy Center and Body Logic Clinic',
          'Therapy volunteer, Stay In Step Brain & Spinal Cord Injury Recovery Center',
          'Adaptive sports volunteer, Wounded Warriors',
          'Medical volunteer, Special Olympics Florida',
        ],
      },
      {
        period: '2025 – Now',
        place: 'Memorial Healthcare System · Florida',
        role: 'PM&R Resident Physician, PGY-2',
        points: [
          'Focus: neurorehabilitation, spinal cord injury, gait and recovery',
          'Member: AAPM&R, Association of Academic Physiatrists, AOCPMR, FSPMR',
        ],
      },
      {
        period: '2026 – Now',
        place: 'The PM&R Files',
        role: 'Creator',
        points: [
          '53 data-driven visual essays on rehabilitation medicine',
          'Rehab, explained by the numbers — read them at thepmrfiles.org',
        ],
      },
      {
        period: '2016 – Now',
        place: 'Freelance Photographer',
        role: 'Travel · Wildlife · Events',
        points: [
          '500+ photographs licensed to buyers worldwide',
          'Featured by the Bolivia and Peru tourism boards',
          'Photography published on 30+ sites; shot on a Sony a7R II',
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
        period: '2026',
        place: 'Frozen Pint',
        role: 'Published author',
        points: [
          'Ninja Creami cookbook: 100+ recipes, all under 500 calories',
          'Paperback on Amazon, 2nd edition (2026)',
        ],
      },
      {
        period: '2021 – Now',
        place: 'U.S. National Parks',
        role: '31 of 63 visited',
        points: [
          'Collects the official brochure from every park he visits',
          'The visits became Parks World, a true-scale 3D atlas on his site',
        ],
      },
      {
        period: '2013 – Now',
        place: 'Five Continents',
        role: 'North America · South America · Europe · Asia · Oceania',
        points: [
          'Backpacked South America end to end',
          'Three months living out of a Jeep on the U.S. West Coast',
          'Half a year in Sydney; six years in New York City',
        ],
      },
      {
        period: '2014 – Now',
        place: 'Runner & Ultrarunner',
        role: 'NCAA cross-country to 54-mile ultras',
        points: [
          'Marathon best 3:03, Honolulu · 3 marathons, 14 half marathons',
          '54.17 miles at the Last of the Felascans backyard ultra (2026)',
          'Clearwater Distance Classic 50K: 2nd in age group, top 10 overall (2023)',
          'NCAA Division III cross-country, NYU',
        ],
      },
      {
        period: 'Toronto → Hollywood, FL',
        place: 'Canadian, Based in Florida',
        role: 'Toronto · Los Angeles · New York · Tampa',
        points: [
          'Born in Toronto, raised in Los Angeles',
          'Medical school in Tampa; residency in South Florida',
          'Couples-matched with his wife Sarah, an EM resident',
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
        <motion.div className="tl-period" variants={itemV}>
          {entry.period}
        </motion.div>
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
        {entry.points && (
          <motion.ul className="tl-points" variants={itemV}>
            {entry.points.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </motion.ul>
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
