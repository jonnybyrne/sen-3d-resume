// Standalone walk-through gallery: a real 3D room (three.js, no React).
// Scrolling dollies the camera down a corridor; the eight prints for sale hang
// alternately on the left and right walls with mats, frames, labels and light
// cones. Clicking a print (or its caption card) opens its full gallery page.
import * as THREE from 'three'
import { GALLERY_PHOTOS, galleryUrl, type GalleryPhoto } from '../data/gallery'
import './gallery.css'

const WALL_X = 3.2
const ROOM_H = 3.4
const PIC_Y = 1.68
const FIRST_Z = -7
const SPACING = 6
const START_Z = 1.5
const END_Z = -52.8
const END_WALL_Z = -58
const TRAVEL = START_Z - END_Z

const picZ = (i: number) => FIRST_Z - i * SPACING

// ---------- renderer / scene ----------
const container = document.getElementById('scene')!
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
renderer.setSize(window.innerWidth, window.innerHeight)
renderer.outputColorSpace = THREE.SRGBColorSpace
renderer.toneMapping = THREE.ACESFilmicToneMapping
renderer.toneMappingExposure = 1.12
container.appendChild(renderer.domElement)

const scene = new THREE.Scene()
scene.background = new THREE.Color('#14100d')

const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 120)
camera.position.set(0, 1.62, START_Z)

scene.add(new THREE.HemisphereLight(0xfff6e6, 0x40382c, 1.3))
const sun = new THREE.DirectionalLight(0xffeec9, 0.7)
sun.position.set(0, ROOM_H - 0.2, 8)
sun.target.position.set(0, 1, -30)
scene.add(sun, sun.target)

// ---------- canvas texture helpers ----------
function canvasTexture(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) {
  const cv = document.createElement('canvas')
  cv.width = w
  cv.height = h
  const ctx = cv.getContext('2d')!
  draw(ctx)
  const tex = new THREE.CanvasTexture(cv)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}

const floorTex = canvasTexture(256, 256, (c) => {
  c.fillStyle = '#54402f'
  c.fillRect(0, 0, 256, 256)
  for (let y = 0; y < 256; y += 64) {
    c.fillStyle = 'rgba(0,0,0,0.16)'
    c.fillRect(0, y, 256, 26)
    c.fillStyle = '#2e231a'
    c.fillRect(0, y + 62, 256, 3)
    c.fillStyle = 'rgba(255,235,200,0.05)'
    c.fillRect(0, y + 6, 256, 10)
  }
})
floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping
floorTex.repeat.set(1.5, 30)

const poolTex = canvasTexture(256, 256, (c) => {
  const g = c.createRadialGradient(128, 128, 10, 128, 128, 128)
  g.addColorStop(0, 'rgba(255,240,210,0.9)')
  g.addColorStop(1, 'rgba(255,240,210,0)')
  c.fillStyle = g
  c.fillRect(0, 0, 256, 256)
})

function labelTexture(photo: GalleryPhoto) {
  return canvasTexture(512, 256, (c) => {
    c.fillStyle = '#f7f3ea'
    c.fillRect(0, 0, 512, 256)
    c.fillStyle = '#20242e'
    let size = 46
    c.font = `600 ${size}px Georgia, serif`
    while (c.measureText(photo.title).width > 452 && size > 26) {
      size -= 2
      c.font = `600 ${size}px Georgia, serif`
    }
    c.fillText(photo.title, 30, 78)
    c.fillStyle = '#6d6a61'
    c.font = '28px Helvetica, Arial, sans-serif'
    c.fillText(photo.place.toUpperCase(), 30, 128)
    c.fillStyle = '#b3541e'
    c.fillRect(30, 168, 54, 5)
    c.fillStyle = '#8a867c'
    c.font = '24px Helvetica, Arial, sans-serif'
    c.fillText('jonnybyrne.com', 30, 216)
  })
}

const endTex = canvasTexture(1400, 760, (c) => {
  c.clearRect(0, 0, 1400, 760)
  c.textAlign = 'center'
  c.fillStyle = '#23202b'
  c.font = '600 104px Georgia, serif'
  c.fillText("Photographs I'm selling", 700, 300)
  c.fillStyle = '#b3541e'
  c.fillRect(620, 356, 160, 6)
  c.fillStyle = '#4c463c'
  c.font = '42px Helvetica, Arial, sans-serif'
  c.fillText('Every photograph is available to license.', 700, 448)
  c.fillText('Full galleries at jonnybyrne.com', 700, 516)
  c.textAlign = 'left'
})

// ---------- the room ----------
const wallMat = new THREE.MeshStandardMaterial({
  color: '#efe8da',
  roughness: 0.96,
  emissive: '#1c1916',
})
const room = new THREE.Group()
scene.add(room)

function addBox(
  w: number,
  h: number,
  d: number,
  x: number,
  y: number,
  z: number,
  mat: THREE.Material
) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat)
  m.position.set(x, y, z)
  room.add(m)
  return m
}

const ROOM_LEN = 6 - END_WALL_Z // z from +6 to END_WALL_Z
const ROOM_CZ = (6 + END_WALL_Z) / 2

const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(WALL_X * 2, ROOM_LEN),
  new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.5, metalness: 0.05 })
)
floor.rotation.x = -Math.PI / 2
floor.position.set(0, 0, ROOM_CZ)
room.add(floor)

const ceil = new THREE.Mesh(
  new THREE.PlaneGeometry(WALL_X * 2, ROOM_LEN),
  new THREE.MeshBasicMaterial({ color: '#b3a892' })
)
ceil.rotation.x = Math.PI / 2
ceil.position.set(0, ROOM_H, ROOM_CZ)
room.add(ceil)

for (const side of [-1, 1]) {
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(ROOM_LEN, ROOM_H), wallMat)
  wall.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2
  wall.position.set(side * WALL_X, ROOM_H / 2, ROOM_CZ)
  room.add(wall)
  // wainscot + crown moulding
  addBox(0.06, 0.95, ROOM_LEN, side * (WALL_X - 0.03), 0.475, ROOM_CZ,
    new THREE.MeshStandardMaterial({ color: '#35312c', roughness: 0.8 }))
  addBox(0.06, 0.18, ROOM_LEN, side * (WALL_X - 0.03), 3.28, ROOM_CZ,
    new THREE.MeshStandardMaterial({ color: '#ded4bf', roughness: 0.9 }))
}

const endWall = new THREE.Mesh(new THREE.PlaneGeometry(WALL_X * 2, ROOM_H), wallMat)
endWall.position.set(0, ROOM_H / 2, END_WALL_Z)
room.add(endWall)
const endArt = new THREE.Mesh(
  new THREE.PlaneGeometry(5.6, 3.04),
  new THREE.MeshStandardMaterial({ map: endTex, roughness: 0.95, transparent: true })
)
endArt.position.set(0, 1.74, END_WALL_Z + 0.02)
room.add(endArt)

const startWall = new THREE.Mesh(new THREE.PlaneGeometry(WALL_X * 2, ROOM_H), wallMat)
startWall.rotation.y = Math.PI
startWall.position.set(0, ROOM_H / 2, 6)
room.add(startWall)

// ceiling beams break up the ceiling plane (one between each pair of prints)
const beamMat = new THREE.MeshStandardMaterial({ color: '#35312c', roughness: 0.8 })
for (let i = 0; i <= GALLERY_PHOTOS.length; i++) {
  addBox(WALL_X * 2, 0.12, 0.18, 0, ROOM_H - 0.06, FIRST_Z + 3 - i * SPACING, beamMat)
}

// benches mid-corridor
const benchMat = new THREE.MeshStandardMaterial({ color: '#2c2622', roughness: 0.6 })
for (const bz of [-20, -38]) {
  addBox(1.9, 0.09, 0.55, 0, 0.46, bz, benchMat)
  addBox(0.08, 0.42, 0.5, -0.8, 0.21, bz, benchMat)
  addBox(0.08, 0.42, 0.5, 0.8, 0.21, bz, benchMat)
}

// ---------- frames ----------
const photoMeshes: THREE.Mesh[] = []
const coneMat = new THREE.MeshBasicMaterial({
  color: 0xffe6b8,
  transparent: true,
  opacity: 0.03,
  blending: THREE.AdditiveBlending,
  depthWrite: false,
  side: THREE.DoubleSide,
})
const frameMat = new THREE.MeshStandardMaterial({ color: '#211d1a', roughness: 0.45 })
const matMat = new THREE.MeshStandardMaterial({ color: '#f7f3ea', roughness: 0.92 })

function buildFrame(photo: GalleryPhoto, tex: THREE.Texture, i: number) {
  const img = tex.image as HTMLImageElement
  const aspect = img.width / img.height
  const h = photo.orient === 'landscape' ? 1.45 : 1.85
  const w = h * aspect
  const side = i % 2 === 0 ? -1 : 1
  const z = picZ(i)

  const g = new THREE.Group()
  g.position.set(side * WALL_X, 0, z)
  g.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2

  const pool = new THREE.Mesh(
    new THREE.PlaneGeometry(w + 1.5, h + 1.5),
    new THREE.MeshBasicMaterial({
      map: poolTex,
      transparent: true,
      opacity: 0.16,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  )
  pool.position.set(0, PIC_Y, 0.02)
  g.add(pool)

  const frame = new THREE.Mesh(new THREE.BoxGeometry(w + 0.3, h + 0.3, 0.09), frameMat)
  frame.position.set(0, PIC_Y, 0.05)
  g.add(frame)

  const mat = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.18, h + 0.18), matMat)
  mat.position.set(0, PIC_Y, 0.1)
  g.add(mat)

  const photoMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.85,
      emissive: 0x555555,
      emissiveMap: tex,
    })
  )
  photoMesh.position.set(0, PIC_Y, 0.11)
  photoMesh.userData.slug = photo.slug
  g.add(photoMesh)
  photoMeshes.push(photoMesh)

  const label = new THREE.Mesh(
    new THREE.PlaneGeometry(0.66, 0.33),
    new THREE.MeshStandardMaterial({ map: labelTexture(photo), roughness: 0.9 })
  )
  label.position.set(w / 2 + 0.48, 1.48, 0.06)
  g.add(label)

  scene.add(g)

  // ceiling light panel + visible light cone aimed at the print
  const panel = new THREE.Mesh(
    new THREE.BoxGeometry(0.5, 0.05, 1.4),
    new THREE.MeshBasicMaterial({ color: 0xfff3d6 })
  )
  panel.position.set(side * (WALL_X - 1.0), ROOM_H - 0.03, z)
  scene.add(panel)

  const from = new THREE.Vector3(side * (WALL_X - 1.0), ROOM_H - 0.06, z)
  const to = new THREE.Vector3(side * WALL_X, PIC_Y, z)
  const len = from.distanceTo(to)
  const cone = new THREE.Mesh(new THREE.ConeGeometry(0.85, len, 32, 1, true), coneMat)
  cone.position.copy(from).lerp(to, 0.5)
  cone.quaternion.setFromUnitVectors(
    new THREE.Vector3(0, -1, 0),
    to.clone().sub(from).normalize()
  )
  scene.add(cone)
}

const loader = new THREE.TextureLoader()
loader.setPath(`${import.meta.env.BASE_URL}gallery/`)
Promise.allSettled(GALLERY_PHOTOS.map((p) => loader.loadAsync(p.file))).then((results) => {
  results.forEach((r, i) => {
    if (r.status === 'fulfilled') {
      r.value.colorSpace = THREE.SRGBColorSpace
      r.value.anisotropy = 4
      buildFrame(GALLERY_PHOTOS[i], r.value, i)
    }
  })
  document.getElementById('g-loader')?.classList.add('done')
})

// ---------- DOM overlays ----------
const introEl = document.getElementById('g-intro')!
const fillEl = document.getElementById('g-progress-fill')!
const capEl = document.getElementById('g-caption')!
const capTitle = document.getElementById('g-cap-title')!
const capPlace = document.getElementById('g-cap-place')!
const capLink = document.getElementById('g-cap-link') as HTMLAnchorElement
let captionIndex = -2 // -2 = nothing shown yet

function setCaption(i: number) {
  if (i === captionIndex) return
  captionIndex = i
  if (i < 0) {
    capEl.classList.remove('on')
    return
  }
  const p = GALLERY_PHOTOS[i]
  capTitle.textContent = p.title
  capPlace.textContent = p.place
  capLink.href = galleryUrl(p.slug)
  capEl.classList.add('on')
}

// ---------- picking ----------
const raycaster = new THREE.Raycaster()
const ndc = new THREE.Vector2()
function pick(clientX: number, clientY: number): THREE.Mesh | null {
  ndc.set((clientX / window.innerWidth) * 2 - 1, -((clientY / window.innerHeight) * 2 - 1))
  raycaster.setFromCamera(ndc, camera)
  const hits = raycaster.intersectObjects(photoMeshes, false)
  return hits.length ? (hits[0].object as THREE.Mesh) : null
}
window.addEventListener('pointermove', (e) => {
  renderer.domElement.style.cursor = pick(e.clientX, e.clientY) ? 'pointer' : ''
})
window.addEventListener('click', (e) => {
  const hit = pick(e.clientX, e.clientY)
  if (hit) window.open(galleryUrl(hit.userData.slug as string), '_blank')
})

// ---------- walk loop ----------
let camZ = START_Z
const look = new THREE.Vector3(0, 1.38, START_Z - 7)
const lookTarget = new THREE.Vector3()
const clock = new THREE.Clock()

function maxScroll() {
  return Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
}

function animate() {
  requestAnimationFrame(animate)
  const dt = Math.min(clock.getDelta(), 0.05)
  const t = clock.elapsedTime
  const p = THREE.MathUtils.clamp(window.scrollY / maxScroll(), 0, 1)

  camZ = THREE.MathUtils.damp(camZ, START_Z - p * TRAVEL, 4.2, dt)
  camera.position.set(Math.sin(t * 0.4) * 0.03, 1.62 + Math.sin(t * 0.55) * 0.015, camZ)

  // gaze drifts toward whichever print is nearest
  let best = -1
  let bestD = Infinity
  let bestSide = 0
  for (let i = 0; i < GALLERY_PHOTOS.length; i++) {
    const d = Math.abs(picZ(i) - camZ)
    if (d < bestD) {
      bestD = d
      best = i
      bestSide = i % 2 === 0 ? -1 : 1
    }
  }
  const w = THREE.MathUtils.clamp(1 - bestD / 6.5, 0, 1)
  lookTarget.set(bestSide * 1.25 * w, 1.38, camZ - 6.5)
  look.x = THREE.MathUtils.damp(look.x, lookTarget.x, 5, dt)
  look.y = THREE.MathUtils.damp(look.y, lookTarget.y, 5, dt)
  look.z = THREE.MathUtils.damp(look.z, lookTarget.z, 5, dt)
  camera.lookAt(look)

  introEl.style.opacity = String(1 - THREE.MathUtils.clamp(p / 0.03, 0, 1))
  fillEl.style.width = `${p * 100}%`
  setCaption(bestD < 3.6 ? best : -1)

  renderer.render(scene, camera)
}
animate()

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
})
