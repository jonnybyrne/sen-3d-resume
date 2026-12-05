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
  stats?: { n: string; l: string }[]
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
          { city: 'Tampa', note: 'Medical school' },
          { city: 'Miami', note: 'Residency — home for now' },
        ],
      },
      {
        place: 'Travel',
        role: 'Five continents, mostly on foot',
        logo: { src: 'stickers/sticker-2-globe.png', alt: 'Globe sticker' },
        points: [
          'The Jeep months — three months living out of a Jeep, up the U.S. West Coast',
          'South America — backpacked end to end',
          'Five continents — traveled and photographed across all of them',
          'National parks — 31 of 63 visited, official brochure collected at every one',
          'Parks World — the parks, rebuilt as a true-scale 3D atlas on jonnybyrne.com',
        ],
      },
      {
        place: 'Photography',
        role: 'Freelance travel & event photographer',
        logo: { src: 'stickers/sticker-3-camera.png', alt: 'Camera sticker' },
        points: [
          'New York City — events photographer across the city',
          'Magazine cover — shot the cover of NYU Stern’s Social Impact Magazine, and served as its photographer',
          'Commercial shoots abroad — parasailing and sandboarding in Huacachina, Peru',
          'Tourism boards — featured by the Bolivia and Peru tourism boards',
          '500+ photos — sold and licensed to buyers around the world',
        ],
        groups: [
          {
            heading: 'Follow the work',
            links: [
              { id: 'instagram', label: '@jonnybyrne on Instagram', href: 'https://www.instagram.com/jonnybyrne' },
              { id: 'site', label: 'jonnybyrne.com', href: 'https://jonnybyrne.com' },
            ],
          },
        ],
      },
      {
        place: 'Education',
        role: 'Business first, then medicine',
        logo: { src: 'stickers/sticker-4-cap.png', alt: 'Graduation cap sticker' },
        groups: [
          {
            heading: 'NYU Stern School of Business',
            sub: 'B.S., May 2018',
            items: [
              'Business Computing & Data Science; Chemistry minor; pre-med track',
              "Dean's List (2016, 2017)",
              'Semester abroad at NYU Sydney, Australia',
              'NCAA Division III cross-country athlete',
            ],
          },
          {
            heading: 'Nova Southeastern — KPCOM',
            sub: 'Medical school',
            items: [
              'Dr. Matthew Schreier Memorial Scholarship, Osteopathic Medicine',
              'AOA Presidential Leadership Award nominee (2023)',
            ],
          },
        ],
      },
      {
        place: 'Data & Consulting',
        role: 'The numbers thread',
        logo: { src: 'stickers/sticker-5-chart.png', alt: 'Chart sticker' },
        points: [
          'Willis Towers Watson — Healthcare Consulting Analyst in New York',
          '$30M+ — healthcare budgets managed for Fortune 500 clients',
          '75% faster — Python and VBA models that cut modeling time',
          'NYU Langone — research assistant on emergency department data',
        ],
      },
      {
        place: 'Research & Publications',
        role: 'Published in sports physiology & rehab',
        logo: { src: 'stickers/sticker-6-book.png', alt: 'Book sticker' },
        groups: [
          {
            heading: 'Peer-Reviewed Papers',
            items: [
              'International Journal of Sports Physiology and Performance (2024) — 24-hour world-record performances vs. the competition: what changed?',
              'Cureus (2023) — wheelchair push training in spinal cord injury: systematic review',
              'Cureus (2023) — attitudes toward syringe services programs in the U.S.: review',
            ],
          },
          {
            heading: 'Published Abstracts',
            items: [
              'Journal of Osteopathic Medicine (2023) — predictors of 24-hour record performances',
              'Journal of Osteopathic Medicine (2023) — syringe services programs review',
              'Journal of Osteopathic Medicine (2023) — burnout, imposter syndrome & perfectionism',
              'Journal of Osteopathic Medicine (2022) — pre-participation physicals & sudden cardiac death',
            ],
          },
          {
            heading: 'Posters & Presentations',
            items: [
              'Florida Osteopathic Medical Association, Poster Session (2023)',
              'Nova Southeastern Research Day, Poster Session (2023)',
              'International Society of Physical and Rehabilitation Medicine — World Congress, Sydney (2024)',
              'Advocacy and Future Trends — plenary talk, World Congress of Physical & Rehabilitation Medicine, Sydney (2024)',
              'Sexual Health for the Person With Spinal Cord Injury — AAP Annual Assembly, San Diego (2025)',
              'Association of Academic Physiatrists Annual Meeting, Phoenix (2025)',
              'FMA Poster Symposium (2022)',
              'NSU Student Research Festival (2022)',
              'NSU Research Day (2022)',
              'In progress: systematic reviews on postpartum return to running and backyard ultrarunning, and a case report of immune-mediated necrotizing myositis after heart transplant',
            ],
          },
        ],
      },
      {
        place: 'Advocacy & Policy',
        role: 'Student leader & health policy voice',
        logo: { src: 'stickers/sticker-7-megaphone.png', alt: 'Megaphone sticker' },
        groups: [
          {
            heading: 'Leadership',
            items: [
              'Chapter President, Student Osteopathic Medical Association (SOMA), NSU-KPCOM (2022 to 2023)',
              'Golden Tibia Award (2023) — SOMA Chapter of the Year under his presidency',
              'Omega Beta Iota, National Osteopathic Political Honor Society (inducted 2023)',
              'Social Media Chair, AOCPMR (2022)',
            ],
          },
          {
            heading: 'Policy — resolutions adopted by SOMA & the AOA House of Delegates',
            items: [
              'Increasing access to naloxone (Narcan) on public transit',
              'Reducing stigma against people who use substances (H-324-A/23)',
              'Improving mental health screening and treatment in older adults',
              'Improving access to care for patients with disabilities (H-352-A/23)',
              'Integrating social determinants of health into medical school curricula',
              'Addressing health misinformation on social media',
            ],
          },
        ],
      },
      {
        place: 'Physician',
        role: 'PM&R resident physician, PGY-2 · Miami',
        logo: { src: 'stickers/sticker-8-steth.png', alt: 'Stethoscope sticker' },
        points: [
          'PGY-2 — current PM&R resident physician in Miami',
          'Focus — neurorehabilitation, spinal cord injury, gait and recovery, pain medicine, sports medicine',
        ],
        groups: [
          {
            heading: 'Also',
            sub: 'Founder & author of data-driven visual essays on rehabilitation medicine — 53 interactive essays, one per topic',
            links: [{ id: 'pmr', label: 'thepmrfiles.org', href: 'https://thepmrfiles.org' }],
          },
        ],
      },
      {
        place: 'Author',
        role: 'Published cookbook author',
        logo: { src: 'stickers/sticker-9-pint.png', alt: 'Frozen Pint sticker' },
        points: [
          'Frozen Pint — a Ninja Creami cookbook, every pint under 500 calories',
          '2nd edition — paperback on Amazon (2026)',
        ],
        cover: {
          src: 'works/covers/frozen-pint.jpg',
          alt: 'Frozen Pint cookbook cover',
          href: 'https://www.amazon.com/dp/B0HP1NGPGQ',
        },
        groups: [
          {
            heading: 'Get the book',
            links: [{ id: 'amz', label: 'Frozen Pint on Amazon', href: 'https://www.amazon.com/dp/B0HP1NGPGQ' }],
          },
        ],
      },
      {
        place: 'Runner & Ultrarunner',
        role: 'Ultramarathon finisher',
        logo: { src: 'stickers/sticker-10-shoe.png', alt: 'Running shoe sticker' },
        stats: [
          { n: '54.17 mi', l: 'Last of the Felascans backyard ultra (2026)' },
          { n: 'Tied 2nd', l: '6-hour race (2026)' },
          { n: '2nd', l: 'Age group, Clearwater 50K (2023) · top 10 overall' },
          { n: '3 / 14', l: 'Marathons / half marathons finished' },
          { n: 'NCAA', l: 'Division III cross-country at NYU' },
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
          { city: 'Tampa', note: 'Medical school' },
          { city: 'Miami', note: 'Residency — home for now' },
        ],
      },
      {
        place: 'Travel',
        role: 'Five continents, mostly on foot',
        logo: { src: 'stickers/sticker-2-globe.png', alt: 'Globe sticker' },
        points: [
          'The Jeep months — three months living out of a Jeep, up the U.S. West Coast',
          'South America — backpacked end to end',
          'Five continents — traveled and photographed across all of them',
          'National parks — 31 of 63 visited, official brochure collected at every one',
          'Parks World — the parks, rebuilt as a true-scale 3D atlas on jonnybyrne.com',
        ],
      },
      {
        place: 'Photography',
        role: 'Freelance travel & event photographer',
        logo: { src: 'stickers/sticker-3-camera.png', alt: 'Camera sticker' },
        points: [
          'New York City — events photographer across the city',
          'Magazine cover — shot the cover of NYU Stern’s Social Impact Magazine, and served as its photographer',
          'Commercial shoots abroad — parasailing and sandboarding in Huacachina, Peru',
          'Tourism boards — featured by the Bolivia and Peru tourism boards',
          '500+ photos — sold and licensed to buyers around the world',
        ],
        groups: [
          {
            heading: 'Follow the work',
            links: [
              { id: 'instagram', label: '@jonnybyrne on Instagram', href: 'https://www.instagram.com/jonnybyrne' },
              { id: 'site', label: 'jonnybyrne.com', href: 'https://jonnybyrne.com' },
            ],
          },
        ],
      },
      {
        place: 'Education',
        role: 'Business first, then medicine',
        logo: { src: 'stickers/sticker-4-cap.png', alt: 'Graduation cap sticker' },
        groups: [
          {
            heading: 'NYU Stern School of Business',
            sub: 'B.S., May 2018',
            items: [
              'Business Computing & Data Science; Chemistry minor; pre-med track',
              "Dean's List (2016, 2017)",
              'Semester abroad at NYU Sydney, Australia',
              'NCAA Division III cross-country athlete',
            ],
          },
          {
            heading: 'Nova Southeastern — KPCOM',
            sub: 'Medical school',
            items: [
              'Dr. Matthew Schreier Memorial Scholarship, Osteopathic Medicine',
              'AOA Presidential Leadership Award nominee (2023)',
            ],
          },
        ],
      },
      {
        place: 'Data & Consulting',
        role: 'The numbers thread',
        logo: { src: 'stickers/sticker-5-chart.png', alt: 'Chart sticker' },
        points: [
          'Willis Towers Watson — Healthcare Consulting Analyst in New York',
          '$30M+ — healthcare budgets managed for Fortune 500 clients',
          '75% faster — Python and VBA models that cut modeling time',
          'NYU Langone — research assistant on emergency department data',
        ],
      },
      {
        place: 'Research & Publications',
        role: 'Published in sports physiology & rehab',
        logo: { src: 'stickers/sticker-6-book.png', alt: 'Book sticker' },
        groups: [
          {
            heading: 'Peer-Reviewed Papers',
            items: [
              'International Journal of Sports Physiology and Performance (2024) — 24-hour world-record performances vs. the competition: what changed?',
              'Cureus (2023) — wheelchair push training in spinal cord injury: systematic review',
              'Cureus (2023) — attitudes toward syringe services programs in the U.S.: review',
            ],
          },
          {
            heading: 'Published Abstracts',
            items: [
              'Journal of Osteopathic Medicine (2023) — predictors of 24-hour record performances',
              'Journal of Osteopathic Medicine (2023) — syringe services programs review',
              'Journal of Osteopathic Medicine (2023) — burnout, imposter syndrome & perfectionism',
              'Journal of Osteopathic Medicine (2022) — pre-participation physicals & sudden cardiac death',
            ],
          },
          {
            heading: 'Posters & Presentations',
            items: [
              'Florida Osteopathic Medical Association, Poster Session (2023)',
              'Nova Southeastern Research Day, Poster Session (2023)',
              'International Society of Physical and Rehabilitation Medicine — World Congress, Sydney (2024)',
              'Advocacy and Future Trends — plenary talk, World Congress of Physical & Rehabilitation Medicine, Sydney (2024)',
              'Sexual Health for the Person With Spinal Cord Injury — AAP Annual Assembly, San Diego (2025)',
              'Association of Academic Physiatrists Annual Meeting, Phoenix (2025)',
              'FMA Poster Symposium (2022)',
              'NSU Student Research Festival (2022)',
              'NSU Research Day (2022)',
              'In progress: systematic reviews on postpartum return to running and backyard ultrarunning, and a case report of immune-mediated necrotizing myositis after heart transplant',
            ],
          },
        ],
      },
      {
        place: 'Advocacy & Policy',
        role: 'Student leader & health policy voice',
        logo: { src: 'stickers/sticker-7-megaphone.png', alt: 'Megaphone sticker' },
        groups: [
          {
            heading: 'Leadership',
            items: [
              'Chapter President, Student Osteopathic Medical Association (SOMA), NSU-KPCOM (2022 to 2023)',
              'Golden Tibia Award (2023) — SOMA Chapter of the Year under his presidency',
              'Omega Beta Iota, National Osteopathic Political Honor Society (inducted 2023)',
              'Social Media Chair, AOCPMR (2022)',
            ],
          },
          {
            heading: 'Policy — resolutions adopted by SOMA & the AOA House of Delegates',
            items: [
              'Increasing access to naloxone (Narcan) on public transit',
              'Reducing stigma against people who use substances (H-324-A/23)',
              'Improving mental health screening and treatment in older adults',
              'Improving access to care for patients with disabilities (H-352-A/23)',
              'Integrating social determinants of health into medical school curricula',
              'Addressing health misinformation on social media',
            ],
          },
        ],
      },
      {
        place: 'Physician',
        role: 'PM&R resident physician, PGY-2 · Miami',
        logo: { src: 'stickers/sticker-8-steth.png', alt: 'Stethoscope sticker' },
        points: [
          'PGY-2 — current PM&R resident physician in Miami',
          'Focus — neurorehabilitation, spinal cord injury, gait and recovery, pain medicine, sports medicine',
        ],
        groups: [
          {
            heading: 'Also',
            sub: 'Founder & author of data-driven visual essays on rehabilitation medicine — 53 interactive essays, one per topic',
            links: [{ id: 'pmr', label: 'thepmrfiles.org', href: 'https://thepmrfiles.org' }],
          },
        ],
      },
      {
        place: 'Author',
        role: 'Published cookbook author',
        logo: { src: 'stickers/sticker-9-pint.png', alt: 'Frozen Pint sticker' },
        points: [
          'Frozen Pint — a Ninja Creami cookbook, every pint under 500 calories',
          '2nd edition — paperback on Amazon (2026)',
        ],
        cover: {
          src: 'works/covers/frozen-pint.jpg',
          alt: 'Frozen Pint cookbook cover',
          href: 'https://www.amazon.com/dp/B0HP1NGPGQ',
        },
        groups: [
          {
            heading: 'Get the book',
            links: [{ id: 'amz', label: 'Frozen Pint on Amazon', href: 'https://www.amazon.com/dp/B0HP1NGPGQ' }],
          },
        ],
      },
      {
        place: 'Runner & Ultrarunner',
        role: 'Ultramarathon finisher',
        logo: { src: 'stickers/sticker-10-shoe.png', alt: 'Running shoe sticker' },
        stats: [
          { n: '54.17 mi', l: 'Last of the Felascans backyard ultra (2026)' },
          { n: 'Tied 2nd', l: '6-hour race (2026)' },
          { n: '2nd', l: 'Age group, Clearwater 50K (2023) · top 10 overall' },
          { n: '3 / 14', l: 'Marathons / half marathons finished' },
          { n: 'NCAA', l: 'Division III cross-country at NYU' },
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
            if (!Icon) {
              return (
                <a
                  key={l.id}
                  className="tl-logo tl-logo-text"
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {l.label}
                </a>
              )
            }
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
        {entry.stats && (
          <motion.div className="tl-stats" variants={itemV}>
            {entry.stats.map((s, i) => (
              <div className="tl-stat" key={i}>
                <div className="tl-stat-n">{s.n}</div>
                <div className="tl-stat-l">{s.l}</div>
              </div>
            ))}
          </motion.div>
        )}
        {entry.points && (
          <motion.ul className="tl-points" variants={itemV}>
            {entry.points.map((p, i) => {
              const cut = p.indexOf(' — ')
              return (
                <li key={i}>
                  {cut > 0 ? (
                    <>
                      <span className="tl-point-head">{p.slice(0, cut)}</span>
                      {' — '}
                      {p.slice(cut + 3)}
                    </>
                  ) : (
                    p
                  )}
                </li>
              )
            })}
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
