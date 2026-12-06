import { useRef, useState } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
  type MotionValue,
} from 'framer-motion'
import { GALLERY_PHOTOS, galleryUrl, type GalleryPhoto } from '../data/gallery'

// One framed photograph on the wall. As the section's scroll progress crosses
// this frame's window it approaches (small, faded, offset), dwells centered,
// then passes the viewer (large, fading). Only the centered frame takes clicks.
function WalkFrame({
  photo,
  index,
  count,
  progress,
  active,
}: {
  photo: GalleryPhoto
  index: number
  count: number
  progress: MotionValue<number>
  active: boolean
}) {
  const seg = 1 / count
  const c = (index + 0.5) * seg
  const keys = [c - seg / 2, c - seg * 0.18, c + seg * 0.18, c + seg / 2]
  const scale = useTransform(progress, keys, [0.62, 0.95, 1.05, 1.55])
  const opacity = useTransform(progress, keys, [0, 1, 1, 0])
  const y = useTransform(progress, keys, [110, 12, -12, -110])
  const drift = index % 2 === 0 ? ['-2.5vw', '0vw', '0vw', '4vw'] : ['2.5vw', '0vw', '0vw', '-4vw']
  const x = useTransform(progress, keys, drift)
  const url = galleryUrl(photo.slug)
  return (
    <motion.figure
      className={`pw-frame ${photo.orient}`}
      style={{ scale, opacity, x, y, zIndex: index + 1, pointerEvents: active ? 'auto' : 'none' }}
    >
      <a className="pw-photo" href={url} target="_blank" rel="noreferrer">
        <img
          src={`${import.meta.env.BASE_URL}gallery/${photo.file}`}
          alt={`${photo.title} — ${photo.place}`}
          loading={index < 2 ? 'eager' : 'lazy'}
        />
      </a>
      <figcaption className="pw-label">
        <span className="pw-label-title">{photo.title}</span>
        <span className="pw-label-place">{photo.place}</span>
        <a className="pw-label-link" href={url} target="_blank" rel="noreferrer">
          See the full gallery →
        </a>
      </figcaption>
    </motion.figure>
  )
}

function Dot({
  index,
  count,
  progress,
}: {
  index: number
  count: number
  progress: MotionValue<number>
}) {
  const seg = 1 / count
  const c = (index + 0.5) * seg
  const opacity = useTransform(progress, [c - seg / 2, c, c + seg / 2], [0.25, 1, 0.25])
  const scale = useTransform(progress, [c - seg / 2, c, c + seg / 2], [1, 1.7, 1])
  return <motion.span className="pw-dot" style={{ opacity, scale }} />
}

function GalleryHead() {
  return (
    <>
      <div className="pw-kicker">THE GALLERY</div>
      <h2 className="pw-title">Photographs I&rsquo;m selling</h2>
      <p className="pw-sub">
        Eight favorites from the road, every one available to license. Keep scrolling to walk the
        wall. Tap a frame to open the full gallery it came from.
      </p>
    </>
  )
}

// The walk-through gallery chapter: sits between the résumé tour and the finale.
// Pure DOM (no glb changes): the 3D camera holds its wide works framing behind it
// while a tall scroll section dollies the reader past framed prints.
export default function PhotoGallery() {
  const ref = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const count = GALLERY_PHOTOS.length
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const [active, setActive] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const i = Math.min(count - 1, Math.max(0, Math.floor(v * count)))
    setActive((prev) => (prev === i ? prev : i))
  })
  const headOpacity = useTransform(scrollYProgress, [0, 0.028], [1, 0])
  const headY = useTransform(scrollYProgress, [0, 0.028], [0, -48])

  if (reduceMotion) {
    return (
      <section className="photo-walk-static">
        <header className="pw-head-static">
          <GalleryHead />
        </header>
        {GALLERY_PHOTOS.map((p) => (
          <figure className={`pw-frame static ${p.orient}`} key={p.file}>
            <a className="pw-photo" href={galleryUrl(p.slug)} target="_blank" rel="noreferrer">
              <img
                src={`${import.meta.env.BASE_URL}gallery/${p.file}`}
                alt={`${p.title} — ${p.place}`}
                loading="lazy"
              />
            </a>
            <figcaption className="pw-label">
              <span className="pw-label-title">{p.title}</span>
              <span className="pw-label-place">{p.place}</span>
              <a className="pw-label-link" href={galleryUrl(p.slug)} target="_blank" rel="noreferrer">
                See the full gallery →
              </a>
            </figcaption>
          </figure>
        ))}
      </section>
    )
  }

  return (
    <section
      className="photo-walk"
      ref={ref}
      style={{ height: `${(count + 1) * 100}vh` }}
      aria-label="Photography gallery"
    >
      <div className="pw-stage">
        <motion.header className="pw-head" style={{ opacity: headOpacity, y: headY }}>
          <GalleryHead />
        </motion.header>
        {GALLERY_PHOTOS.map((p, i) => (
          <WalkFrame
            key={p.file}
            photo={p}
            index={i}
            count={count}
            progress={scrollYProgress}
            active={active === i}
          />
        ))}
        <div className="pw-dots" aria-hidden="true">
          {GALLERY_PHOTOS.map((p, i) => (
            <Dot key={p.file} index={i} count={count} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  )
}
