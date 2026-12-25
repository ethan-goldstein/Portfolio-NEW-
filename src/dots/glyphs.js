/* The pictures the dots make. Each one is drawn on a 100 by 100 canvas and then turned into a grid
   of dots, so keep strokes thick (3 or more) and shapes simple.

   Used by name from src/content/data.js: interests, projects and jobs each have a picture. */
const TAU = Math.PI * 2
const line = (c, w, ...pts) => { c.lineWidth = w; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke() }
const shape = (c, ...pts) => { c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill() }
const ring = (c, x, y, r, w) => { c.lineWidth = w; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke() }
const arc = (c, x, y, r, w, a, b) => { c.lineWidth = w; c.beginPath(); c.arc(x, y, r, a, b); c.stroke() }
const oval = (c, x, y, rx, ry, w, turn = 0) => { c.lineWidth = w; c.beginPath(); c.ellipse(x, y, rx, ry, turn, 0, TAU); c.stroke() }
const disc = (c, x, y, r) => { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill() }
const box = (c, x, y, w, h, r = 0) => { c.beginPath(); c.roundRect(x, y, w, h, r); c.fill() }
const path = (c, d) => c.fill(new Path2D(d))
const trace = (c, d, w) => { c.lineWidth = w; c.stroke(new Path2D(d)) }
const cut = (c, fn) => { c.globalCompositeOperation = 'destination-out'; fn(); c.globalCompositeOperation = 'source-over' }

export const GLYPHS = {
  /* ------------------------------------------------------- interests */
  // a small neural network
  ai(c) {
    const layers = [[12, [26, 50, 74]], [37.5, [12, 37, 63, 88]], [63, [12, 37, 63, 88]], [88, [34, 66]]]
    for (let i = 0; i < 3; i++) for (const a of layers[i][1]) for (const b of layers[i + 1][1]) line(c, 1.3, [layers[i][0], a], [layers[i + 1][0], b])
    for (const [x, ys] of layers) for (const y of ys) { cut(c, () => disc(c, x, y, 9)); disc(c, x, y, 6.6) }
  },
  // a quadcopter from above
  drone(c) {
    const far = [[21, 21], [79, 21], [21, 79], [79, 79]]
    for (const [x, y] of far) line(c, 5, [50, 50], [x, y])
    for (const [x, y] of far) { ring(c, x, y, 17, 3); disc(c, x, y, 4.5); const s = (x - 50) * (y - 50) > 0 ? 1 : -1; line(c, 3, [x - 11, y - 6 * s], [x + 11, y + 6 * s]) }
    cut(c, () => box(c, 34, 30, 32, 40, 10))
    box(c, 37, 33, 26, 34, 8)
    cut(c, () => disc(c, 50, 42, 5)); disc(c, 50, 42, 2.4)
  },
  // a radar scope, mid sweep
  radar(c) {
    for (const r of [46, 31, 16]) ring(c, 50, 50, r, r === 46 ? 3.4 : 1.8)
    line(c, 1.6, [50, 4], [50, 96]); line(c, 1.6, [4, 50], [96, 50])
    c.beginPath(); c.moveTo(50, 50); c.arc(50, 50, 45, -1.32, -0.42); c.closePath(); c.fill()
    for (const [x, y, r] of [[30, 34, 4.4], [66, 71, 4.4], [27, 68, 3]]) { cut(c, () => disc(c, x, y, r + 2.6)); disc(c, x, y, r) }
  },
  // </>
  code(c) {
    line(c, 9, [28, 24], [7, 50], [28, 76]); line(c, 9, [72, 24], [93, 50], [72, 76]); line(c, 9, [59, 15], [41, 85])
  },
  // a binary tree, with one search running down it
  tree(c) {
    const at = [[50, 13], [27, 43], [73, 43], [12, 80], [38, 80], [62, 80], [88, 80]]
    const found = [0, 2, 5]
    for (const [a, b] of [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]]) line(c, found.includes(a) && found.includes(b) ? 5.5 : 1.8, at[a], at[b])
    at.forEach(([x, y], i) => {
      cut(c, () => disc(c, x, y, 13))
      if (found.includes(i)) disc(c, x, y, 10.5)
      else ring(c, x, y, 9, 3)
    })
  },
  // Wi-Fi
  wifi(c) {
    for (const r of [70, 48, 26]) arc(c, 50, 82, r, 8.5, -Math.PI * 0.75, -Math.PI * 0.25)
    disc(c, 50, 82, 7.5)
  },
  // a game controller
  pad(c) {
    path(c, 'M27 28 H73 C88 28 92 44 95 62 C98 78 90 84 82 76 L71 65 H29 L18 76 C10 84 2 78 5 62 C8 44 12 28 27 28 Z')
    cut(c, () => {
      box(c, 26, 37, 5.6, 19, 1); box(c, 19.3, 43.7, 19, 5.6, 1)
      for (const [x, y] of [[72, 38.5], [72, 54.5], [64, 46.5], [80, 46.5]]) disc(c, x, y, 3.5)
      box(c, 45, 44, 10, 4, 2)
    })
  },
  // a chip
  chip(c) {
    for (const p of [26, 38, 50, 62, 74]) { box(c, p - 2.1, 3, 4.2, 94, 1.5); box(c, 3, p - 2.1, 94, 4.2, 1.5) }
    cut(c, () => box(c, 13, 13, 74, 74, 9)); box(c, 16.5, 16.5, 67, 67, 7)
    cut(c, () => box(c, 21.5, 21.5, 57, 57, 4)); box(c, 34, 34, 32, 32, 4)
    cut(c, () => { box(c, 41, 41, 18, 18, 2) }); box(c, 45.5, 45.5, 9, 9, 1)
    disc(c, 27.5, 27.5, 2.4)
  },

  /* -------------------------------------------------------- projects */
  // LOCI: a memory palace
  palace(c) {
    shape(c, [50, 6], [95, 31], [5, 31])
    cut(c, () => disc(c, 50, 22.5, 4.6))
    box(c, 9, 34.5, 82, 5, 1)
    for (const x of [14, 32.6, 51.4, 70]) { box(c, x, 43, 16, 3.6, 1); box(c, x + 2.5, 47.6, 11, 28, 0); box(c, x, 76.6, 16, 3.6, 1) }
    box(c, 7, 83, 86, 5, 1); box(c, 2, 90, 96, 5.5, 1)
  },
  // PARALLAX: a database, with an older version of itself behind it
  database(c) {
    const can = (x, y, w, solid) => {
      const h = 62, ry = w * 0.17
      if (solid) { cut(c, () => { box(c, x - 4, y - ry - 1, w + 8, h + ry + 9, 9) }); box(c, x, y, w, h, 0); c.beginPath(); c.ellipse(x + w / 2, y + h, w / 2, ry, 0, 0, TAU); c.fill() }
      if (solid) {
        cut(c, () => { for (const g of [0, 20.5, 41]) { c.lineWidth = 4; c.beginPath(); c.ellipse(x + w / 2, y + g, w / 2 + 1, ry, 0, 0, Math.PI); c.stroke() } c.beginPath(); c.ellipse(x + w / 2, y, w / 2 + 1, ry + 0.5, 0, 0, TAU); c.fill() })
        c.beginPath(); c.ellipse(x + w / 2, y - 2, w / 2, ry - 0.5, 0, 0, TAU); c.fill()
      } else { oval(c, x + w / 2, y, w / 2, ry, 2.6); line(c, 2.6, [x, y], [x, y + h]); line(c, 2.6, [x + w, y], [x + w, y + h]); arc(c, x + w / 2, y + h - 34, w / 2, 0.01, 0, 0.01); c.beginPath(); c.lineWidth = 2.6; c.ellipse(x + w / 2, y + h, w / 2, ry, 0, 0, Math.PI); c.stroke(); for (const g of [20, 41]) { c.beginPath(); c.ellipse(x + w / 2, y + g, w / 2, ry, 0, 0, Math.PI); c.stroke() } }
    }
    can(40, 13, 54, false)
    can(6, 26, 56, true)
  },
  // NULLHYP: the bell curve, and the thin tail a result has to land in
  bell(c) {
    const y = (x) => 82 - 70 * Math.exp(-Math.pow((x - 46) / 17, 2) / 2)
    const pts = []; for (let x = 3; x <= 97; x += 1.5) pts.push([x, y(x)])
    line(c, 4.4, ...pts)
    const tail = pts.filter(([x]) => x >= 70)
    shape(c, [70, 82], ...tail, [97, 82])
    line(c, 3, [2, 85], [98, 85])
    for (let v = 14; v < 82; v += 8) line(c, 2, [70, v], [70, v + 4])
    for (const x of [12, 29, 46, 63, 80]) line(c, 2.4, [x, 85], [x, 91])
  },
  // BLACKHOLE: the ring of light, with the disk cutting across the front
  hole(c) {
    c.save(); c.translate(50, 50); c.rotate(-0.16)
    ring(c, 0, 0, 25, 9)
    arc(c, 0, 0, 40, 5, Math.PI * 1.07, Math.PI * 1.93)
    cut(c, () => { c.beginPath(); c.ellipse(0, 6, 54, 10.4, 0, 0, TAU); c.fill() })
    c.beginPath(); c.ellipse(0, 6, 49, 6.4, 0, 0, TAU); c.fill()
    c.restore()
  },
  // BIOMECHANICS: a hitter as joints and bones
  swing(c) {
    const bones = [[[46, 26], [52, 52]], [[46, 27], [62, 32]], [[62, 32], [74, 24]], [[46, 27], [59, 21]], [[59, 21], [74, 24]], [[52, 52], [36, 66]], [[36, 66], [24, 90]], [[52, 52], [67, 67]], [[67, 67], [75, 90]]]
    for (const [a, b] of bones) line(c, 4, a, b)
    line(c, 5.5, [74, 24], [92, 6]); line(c, 3, [70, 28], [76, 22])
    disc(c, 40, 13, 8.5)
    for (const [x, y] of [[46, 27], [62, 32], [59, 21], [74, 24], [52, 52], [36, 66], [67, 67], [24, 90], [75, 90]]) { cut(c, () => disc(c, x, y, 5.6)); disc(c, x, y, 4) }
    arc(c, 50, 40, 44, 1.8, 2.5, 3.9)
  },
  // AUTONOMOUS OS: eleven agents around one core
  agents(c) {
    for (let i = 0; i < 11; i++) {
      const a = (i / 11) * TAU - Math.PI / 2, x = 50 + Math.cos(a) * 41, y = 50 + Math.sin(a) * 41
      line(c, 1.8, [50, 50], [x, y])
      cut(c, () => disc(c, x, y, 8)); disc(c, x, y, 6.2)
    }
    cut(c, () => disc(c, 50, 50, 21)); ring(c, 50, 50, 17, 3.4); box(c, 41, 41, 18, 18, 4)
  },
  // WIFI SENSING: a signal, and the dip somebody makes by walking through it
  signal(c) {
    const pts = []
    for (let x = 2; x <= 98; x += 0.8) { const dip = Math.exp(-Math.pow((x - 52) / 13, 2)); pts.push([x, 34 + dip * 36 + Math.sin(x * 0.62) * 8 * (1 - dip * 0.65) + Math.sin(x * 1.7) * 2.4]) }
    line(c, 4.4, ...pts)
    line(c, 2, [2, 90], [98, 90])
    for (let x = 6; x < 98; x += 8.6) line(c, 2, [x, 90], [x, x > 34 && x < 70 ? 80 : 85.5])
  },
  // LINE PREDICTOR: a football
  football(c) {
    c.save(); c.translate(50, 50); c.rotate(-0.6)
    path(c, 'M-47 0 C-34 -30 34 -30 47 0 C34 30 -34 30 -47 0 Z')
    cut(c, () => { line(c, 3, [-17, 0], [17, 0]); for (const x of [-13, -4.4, 4.4, 13]) line(c, 3, [x, -6.4], [x, 6.4]); trace(c, 'M-33 -20 Q-26 0 -33 20 M33 -20 Q26 0 33 20', 3.4) })
    c.restore()
  },
  // ABROAD: a globe, and one flight across it
  globe(c) {
    ring(c, 50, 50, 44, 3.4)
    for (const rx of [15, 32]) oval(c, 50, 50, rx, 44, 1.9)
    line(c, 1.9, [50, 6], [50, 94]); line(c, 1.9, [6, 50], [94, 50])
    for (const dy of [22]) for (const s of [-1, 1]) { const w = Math.sqrt(44 * 44 - dy * dy); line(c, 1.9, [50 - w, 50 + dy * s], [50 + w, 50 + dy * s]) }
    cut(c, () => trace(c, 'M22 66 Q42 16 78 36', 9)); trace(c, 'M22 66 Q42 16 78 36', 4.6)
    for (const [x, y] of [[22, 66], [78, 36]]) { cut(c, () => disc(c, x, y, 8.4)); disc(c, x, y, 5.6) }
  },
  // BLACKTOP: a basketball
  basketball(c) {
    disc(c, 50, 50, 45)
    cut(c, () => { line(c, 3.6, [50, 0], [50, 100]); line(c, 3.6, [0, 50], [100, 50]); arc(c, -2, 50, 31, 3.6, -1.4, 1.4); arc(c, 102, 50, 31, 3.6, Math.PI - 1.4, Math.PI + 1.4) })
  },

  /* ------------------------------------------------------ experience */
  // SafeRides
  car(c) {
    path(c, 'M8 66 V54 C8 49 11 47 16 46 L25 44 L35 29 C37 26 40 25 44 25 H64 C68 25 71 26 73 29 L82 44 L88 46 C92 47 94 50 94 54 V66 C94 68 93 69 91 69 H11 C9 69 8 68 8 66 Z')
    cut(c, () => { path(c, 'M31 44 L39 32.5 C40 31 41 30.5 43 30.5 H51.5 V44 Z M56 30.5 H64 C66 30.5 67 31 68 32.5 L75 44 H56 Z'); disc(c, 27, 69, 13); disc(c, 75, 69, 13) })
    for (const x of [27, 75]) { ring(c, x, 69, 7.6, 4); disc(c, x, 69, 2.2) }
  },
  // Independent: a terminal
  terminal(c) {
    box(c, 5, 14, 90, 72, 8); cut(c, () => box(c, 9.5, 29, 81, 52.5, 4))
    cut(c, () => { for (const x of [15, 23.5, 32]) disc(c, x, 21.5, 2.7) })
    line(c, 6, [21, 41], [35, 53], [21, 65]); line(c, 6, [44, 66], [66, 66])
  },
  // GovCIO: records under lock
  shield(c) {
    path(c, 'M50 4 L90 18 V48 C90 72 72 88 50 97 C28 88 10 72 10 48 V18 Z')
    cut(c, () => path(c, 'M50 10.5 L84 22.5 V48 C84 68 69 82 50 90.5 C31 82 16 68 16 48 V22.5 Z'))
    arc(c, 50, 42, 11, 5, Math.PI, 0); line(c, 5, [39, 42], [39, 50]); line(c, 5, [61, 42], [61, 50])
    box(c, 31, 48, 38, 27, 4); cut(c, () => { disc(c, 50, 59, 4); box(c, 48, 60, 4, 9, 1) })
  },
  // Oxford: paper turned into data
  scan(c) {
    trace(c, 'M22 6 H62 L80 24 V94 H22 Z', 4.4); trace(c, 'M61 7 V25 H79', 3.4)
    for (const [y, w] of [[36, 40], [47, 34], [73, 40], [84, 26]]) box(c, 31, y - 1.9, w, 3.8, 1)
    cut(c, () => box(c, 4, 55, 92, 10)); box(c, 4, 57.4, 92, 5.4, 2)
  },
  // The Baseball Zone
  baseball(c) {
    ring(c, 50, 50, 44, 4)
    for (const s of [-1, 1]) {
      const x0 = 50 + s * 58
      arc(c, x0, 50, 38, 2.6, s > 0 ? Math.PI - 0.92 : -0.92, s > 0 ? Math.PI + 0.92 : 0.92)
      for (let a = -0.78; a <= 0.79; a += 0.26) { const d = s > 0 ? Math.PI - a : a, x = x0 + Math.cos(d) * 38, y = 50 + Math.sin(d) * 38; line(c, 2.6, [x - 5.4, y - 3 * (a < 0 ? 1 : -1)], [x, y], [x + 5.4, y - 3 * (a < 0 ? 1 : -1)]) }
    }
  },
  // South Carolina: graduating
  cap(c) {
    shape(c, [50, 16], [97, 38], [50, 60], [3, 38])
    path(c, 'M23 53 L50 65.5 L77 53 V70 C68 79 32 79 23 70 Z')
    line(c, 3.4, [50, 38], [88, 46], [88, 68]); disc(c, 88, 70, 4.4); shape(c, [88, 70], [93, 85], [83, 85])
    cut(c, () => line(c, 2.4, [50, 38], [80, 44.5]))
  },
  // Wootton High
  book(c) {
    path(c, 'M47 24 C38 15 20 14 6 17 V78 C20 75 38 76 47 85 Z M53 24 C62 15 80 14 94 17 V78 C80 75 62 76 53 85 Z')
    cut(c, () => { for (const y of [32, 43, 54]) { trace(c, `M14 ${y - 2} Q29 ${y - 4} 39 ${y + 3}`, 3); trace(c, `M86 ${y - 2} Q71 ${y - 4} 61 ${y + 3}`, 3) } })
  },
}

/* The grid cells a drawing covers, left to right, as x and y in cells. */
export function cells(draw, n) {
  const k = 4
  const c = document.createElement('canvas')
  c.width = c.height = n * k
  const x = c.getContext('2d', { willReadFrequently: true })
  x.scale((n * k) / 100, (n * k) / 100)
  x.fillStyle = x.strokeStyle = '#fff'
  x.lineJoin = x.lineCap = 'round'
  draw(x)
  const px = x.getImageData(0, 0, n * k, n * k).data
  const out = []
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    let ink = 0
    for (let a = 0; a < k; a++) for (let b = 0; b < k; b++) ink += px[((j * k + b) * n * k + i * k + a) * 4 + 3]
    if (ink > 255 * k * k * 0.42) out.push([i, j])
  }
  return out
}
export const gridFor = (width) => Math.round(Math.min(64, Math.max(40, width / 6.6)))
