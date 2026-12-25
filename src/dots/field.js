/* The dot field behind the whole site.
 *
 * One set of dots, three ribbons (orange, purple, cyan). They are drawn in from the left when the
 * site opens, gather into the name, then let go and become the slow ribbon behind every page. Each
 * page only changes the pose, so moving between pages is one continuous motion.
 *
 * Two things borrow dots from the ribbon:
 *   shape()  four in ten stand on a grid and draw a picture (glyphs.js)
 *   ring()   three in ten, or seven with the picture's, run round a video as a ring of gold
 *
 * Where a dot belongs is worked out in the vertex shader from its row and column. On top of that
 * every dot has a little weight: the cursor pushes it, drags it along and lets it spring back. The
 * shader works that out too and hands the result to itself for the next frame (transform feedback),
 * so none of it costs the page any JavaScript. */
import { getGL, program, clamp, smooth, ease, prefersStill } from './gl'
import { NAME } from './name'
import { cells, gridFor } from './glyphs'

const VERT = `#version 300 es
precision highp float;
in vec3 aName;          // where this dot stands in the name or picture, and whether it takes part
in vec4 aOff;           // how far it has been knocked from its place, and how fast it is going
uniform vec2 uRes;      // css pixels
uniform float uDpr, uTime, uCols, uRows, uDraw, uGather, uScroll, uDot, uSweep, uFat, uLive, uShift;
uniform vec2 uInk;      // left and right edge of what is being drawn, for the colour
uniform vec4 uBox;      // the ring: centre, half width, half height
uniform vec4 uRing;     // corner radius, how far round it has spun, and how much of each group is on it
uniform vec4 uMouse;    // where the cursor is, how strongly it pushes, and the seconds in this frame
uniform vec2 uMove;     // how fast the cursor is moving
uniform vec2 uCalm;     // 1 where the cursor has no effect: on the ring, on a picture
uniform vec3 uBurst;    // a click: where, and how long ago
uniform vec4 uPose;     // centre y, amplitude, slope, half width  (all as a share of the height)
uniform vec4 uLook;     // brightness, twist, x offset, x scale
out vec3 vColor;
out float vAlpha;
out float vSolid;
out vec4 vOff;

float hash(float n) { return fract(sin(n * 91.3458) * 47453.5453); }

/* a point s of the way round a box with round corners, and which way is out */
vec2 around(float s, vec2 h, float r, out vec2 n) {
  vec2 k = h - r;
  float q = 1.5707963 * r, d = s * 4.0 * (k.x + k.y + q) , a;
  // the four sides are 2k long, so walk: top, corner, right, corner, bottom, corner, left, corner
  if (d < 2.0 * k.x) { n = vec2(0, 1); return vec2(-k.x + d, h.y); } d -= 2.0 * k.x;
  if (d < q) { a = d / r; n = vec2(sin(a), cos(a)); return k + n * r; } d -= q;
  if (d < 2.0 * k.y) { n = vec2(1, 0); return vec2(h.x, k.y - d); } d -= 2.0 * k.y;
  if (d < q) { a = d / r; n = vec2(cos(a), -sin(a)); return vec2(k.x, -k.y) + n * r; } d -= q;
  if (d < 2.0 * k.x) { n = vec2(0, -1); return vec2(k.x - d, -h.y); } d -= 2.0 * k.x;
  if (d < q) { a = d / r; n = vec2(-sin(a), -cos(a)); return -k + n * r; } d -= q;
  if (d < 2.0 * k.y) { n = vec2(-1, 0); return vec2(-h.x, -k.y + d); } d -= 2.0 * k.y;
  a = min(d / r, 1.5707963); n = vec2(-cos(a), sin(a)); return vec2(-k.x, k.y) + n * r;
}

void main() {
  float id = float(gl_VertexID);
  float per = uCols * uRows;
  float r = floor(id / per);                 // which ribbon
  float k = id - r * per;
  float col = floor(k / uRows), row = k - col * uRows;
  float u = (col + 0.5) / uCols;             // along the ribbon
  float v = (row + 0.5) / uRows * 2.0 - 1.0; // across it
  float rnd = hash(id + 1.0), rnd2 = hash(id + 7919.0);

  // ---- the ribbon: a strip that waves and slowly turns over itself
  float t = uTime, ph = r * 2.1;
  float w = sin(u * 5.3 + t * 0.23 + ph) * 0.62 + sin(u * 9.7 - t * 0.16 + ph * 1.7) * 0.24 + sin(u * 2.1 + t * 0.09 + ph * 0.6) * 0.3;
  float turn = u * 6.4 * uLook.y + t * 0.21 + ph * 1.3 + sin(u * 3.1 + t * 0.12 + ph) * 1.1 + uScroll * 1.6;
  float hw = uPose.w * (0.62 + 0.38 * sin(u * 3.7 + ph + t * 0.1));
  float x = (u - 0.5) * uRes.x * uLook.w + uLook.z * uRes.x;
  float y = (uPose.x + w * uPose.y + (x / uRes.x) * uPose.z + v * hw * cos(turn)) * uRes.y;
  float z = v * hw * sin(turn);              // -hw .. hw, towards the viewer is positive
  float persp = 1.0 / (1.0 - z * 0.9);
  vec2 rib = vec2(x, y) * mix(1.0, persp, 0.5);

  // ---- where this dot stands in the name
  float g = clamp((uGather * 1.55 - (u * 0.3 + rnd * 0.25)), 0.0, 1.0);
  g = g * g * (3.0 - 2.0 * g) * aName.z;
  vec2 spot = aName.xy + vec2(0.0, uShift) + uLive * 2.4 * vec2(sin(t * 0.9 + aName.y * 0.018), cos(t * 0.8 + aName.x * 0.02));
  vec2 way = spot - rib;
  vec2 bend = vec2(-way.y, way.x) * sin(g * 3.14159) * (rnd2 - 0.5) * 0.35;
  vec2 pos = mix(rib, spot, g) + bend;

  // ---- and where it runs if it is part of the ring
  float group = mod(k * 7.0 + r * 3.0, 10.0);
  float called = group < 3.5 ? uRing.z : group < 6.5 ? uRing.w : 0.0;
  float q = clamp(called * 1.5 - rnd * 0.5, 0.0, 1.0);
  q = q * q * (3.0 - 2.0 * q);
  float s = fract(hash(id + 331.0) + uRing.y * (0.65 + 0.7 * rnd2)), out1 = hash(id + 97.0);
  bool core = rnd > 0.34;
  float stray = core ? (out1 - 0.5) * 3.2 : pow(out1, 2.4) * 30.0 + sin(s * 50.0 + t * 1.6) * 2.0;
  vec2 n, ring = uBox.xy + around(s, uBox.zw + 2.5, max(uRing.x, 1.0), n);
  ring += n * stray;
  vec2 go = ring - pos;
  pos = mix(pos, ring, q) + vec2(go.y, -go.x) * sin(q * 3.14159) * (0.22 + 0.3 * rnd2); // they spiral in

  // ---- the cursor. A push outwards, a drag along with it, a spring home
  float dt = uMouse.w;
  vec2 off = aOff.xy, vel = aOff.zw, from = pos + off - uMouse.xy;
  float far = length(from), reach = uRes.x < 641.0 ? 0.55 : 1.0, touch = (1.0 - uCalm.x * q) * (1.0 - uCalm.y * g), near = exp(-far * far / (12500.0 * reach * reach)) * uMouse.z * touch;
  vec2 away = from / max(far, 1.0);
  float weight = 0.7 + 0.7 * rnd2;
  vel += away * near * 6800.0 * reach / weight * dt;
  vel += (uMove - vel) * min(1.0, near * smoothstep(60.0, 700.0, length(uMove)) * 11.0 * dt);
  vec2 hit = pos + off - uBurst.xy;
  float wave = (length(hit) - uBurst.z * 1100.0) / 70.0;
  vel += hit / max(length(hit), 1.0) * exp(-wave * wave - uBurst.z * 3.2) * 9500.0 * touch / weight * dt;
  vel += -off * 30.0 * dt;
  vel *= exp(-4.0 * dt);
  off += vel * dt;
  float o = length(off);
  if (o > 340.0) off *= 340.0 / o;
  vOff = vec4(off, vel);
  pos += off;
  float hot = clamp(length(vel) / 900.0, 0.0, 1.0);

  gl_Position = vec4(pos / uRes * 2.0, 0.0, 1.0);
  float edge = exp(-pow((uSweep - 0.05 - (aName.x / uRes.x + 0.5)) * 14.0, 2.0)) * g;
  gl_PointSize = uDpr * mix(uDot * (0.72 + 0.7 * persp * (0.5 + 0.5 * rnd)), uDot * uFat * (1.25 + 0.9 * edge), g);
  gl_PointSize = mix(gl_PointSize, uDpr * uDot * (core ? 0.6 + 0.65 * rnd2 : 0.5 + 0.5 * rnd2), q);

  // ---- colour runs along the ribbon and turns white inside the name
  vec3 c0 = vec3(1.0, 0.42, 0.10), c1 = vec3(0.50, 0.24, 0.98), c2 = vec3(0.05, 0.74, 0.90);
  float m = fract(r / 3.0 + u * 0.55 + t * 0.012) * 3.0;
  vec3 c = m < 1.0 ? mix(c0, c1, m) : m < 2.0 ? mix(c1, c2, m - 1.0) : mix(c2, c0, m - 2.0);
  // inside the name the colour stays, brighter, until the white sweep passes over the letters
  float across = aName.x / uRes.x + 0.5;
  float white = smoothstep(0.0, 0.12, uSweep - across);
  float ink = clamp((across - uInk.x) / (uInk.y - uInk.x), 0.0, 1.0);
  vec3 inked = ink < 0.5 ? mix(c0, c1, ink * 2.0) : mix(c1, c2, ink * 2.0 - 1.0);
  vColor = mix(c, mix(inked * 1.1 + 0.12, vec3(0.957, 0.957, 0.965), white), smoothstep(0.1, 0.8, g));

  float shade = 0.24 + 0.76 * smoothstep(-0.9, 1.0, z / max(hw, 0.001));  // far side is dimmer
  shade *= 0.55 + 0.45 * rnd;
  float ends = smoothstep(0.0, 0.12, u) * smoothstep(1.0, 0.88, u);
  float draw = smoothstep(0.0, 0.10, uDraw - u - rnd * 0.05);              // drawn in from the left
  float lead = exp(-pow((uDraw - 0.06 - u) * 15.0, 2.0)) * step(uDraw, 1.15); // bright leading edge
  vAlpha = mix((shade * ends * uLook.x + lead * 0.8) * draw, 0.92, g);
  vSolid = 0.6;

  // ---- gold: hot in the middle of the ring, deeper towards the strays, two glints running round it
  if (q > 0.0) {
    float glint = pow(0.5 + 0.5 * cos(6.28318 * (s * 2.0 - t * 0.13)), 9.0);
    vec3 gold = core ? mix(vec3(1.0, 0.66, 0.17), vec3(1.0, 0.86, 0.50), rnd2) : mix(vec3(1.0, 0.62, 0.16), vec3(0.72, 0.31, 0.03), clamp(stray / 26.0, 0.0, 1.0));
    gold = mix(gold, vec3(1.0, 0.96, 0.82), glint * (core ? 0.85 : 0.35));
    float shine = (core ? 0.8 : 0.62 * (1.0 - clamp(stray / 34.0, 0.0, 1.0))) * (0.72 + 0.28 * sin(t * (1.5 + 3.0 * rnd2) + rnd * 40.0)) + glint * 0.25;
    vColor = mix(vColor, gold, q);
    vAlpha = mix(vAlpha, shine, q);
    vSolid = mix(0.6, 0.95, q);
  }

  // dots the cursor has touched light up
  vColor = mix(vColor, vColor * 1.25 + 0.16, hot);
  vAlpha = min(1.0, vAlpha * (1.0 + 2.4 * near + 2.6 * hot));
  gl_PointSize *= 1.0 + 0.35 * near + 0.45 * hot;
  if (vAlpha < 0.004) gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
}`

const FRAG = `#version 300 es
precision mediump float;
in vec3 vColor;
in float vAlpha;
in float vSolid;
out vec4 o;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = smoothstep(1.0, 0.45, d) * vAlpha;
  o = vec4(vColor * a, a * vSolid);   // mostly additive, so crossing ribbons glow
}`

/*            centre y  amp    slope  width   bright twist x-off  x-scale */
const POSES = {
  intro:      [0.0,     0.13,  0.0,   0.045,  1.0,   0.7,  0,     1.05],
  home:       [-0.17,   0.17,  0.16,  0.15,   0.62,  1.0,  0.05,  1.3],
  projects:   [-0.40,   0.07,  0.08,  0.10,   0.26,  1.0,  -0.05, 1.3],
  project:    [0.30,    0.10,  -0.10, 0.12,   0.26,  1.0,  0.1,   1.3],
  experience: [-0.37,   0.09,  -0.16, 0.11,   0.26,  1.1,  0.05,  1.3],
  about:      [-0.40,   0.07,  0.14,  0.11,   0.26,  0.9,  0.05,  1.3],
  resume:     [0.0,     0.26,  0.10,  0.16,   0.30,  0.8,  0,     1.35],
  contact:    [-0.30,   0.13,  0.20,  0.17,   0.42,  1.1,  0.05,  1.35],
}

export function createField(canvas) {
  const gl = getGL(canvas, { alpha: true })
  if (!gl) return null

  const small = Math.min(window.innerWidth, window.innerHeight) < 600
  const ROWS = small ? 22 : 34
  const COLS = small ? 170 : 270
  const N = ROWS * COLS * 3

  let prog, buf, vaos, offs, turn = 0
  const setup = () => {
    prog = program(gl, VERT, FRAG, ['aName', 'aOff'], ['vOff'])
    buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, name, gl.DYNAMIC_DRAW)
    // two copies of the knocks: one is read while the other is written, then they swap
    offs = [0, 1].map(() => { const o = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, o); gl.bufferData(gl.ARRAY_BUFFER, N * 16, gl.DYNAMIC_COPY); return o })
    vaos = offs.map((o) => {
      const v = gl.createVertexArray()
      gl.bindVertexArray(v)
      gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0)
      gl.bindBuffer(gl.ARRAY_BUFFER, o); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 0, 0)
      return v
    })
    gl.bindBuffer(gl.ARRAY_BUFFER, null)
    gl.useProgram(prog.p)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
    gl.clearColor(0, 0, 0, 0)
  }
  const name = new Float32Array(N * 3)
  try { setup() } catch (e) { console.warn('dot field off:', e.message); return null }

  let W = 1, H = 1, dpr = 1
  const resize = () => {
    W = window.innerWidth
    H = window.innerHeight
    dpr = Math.min(window.devicePixelRatio || 1, 1.75)
    canvas.width = Math.round(W * dpr)
    canvas.height = Math.round(H * dpr)
    gl.viewport(0, 0, canvas.width, canvas.height)
  }
  resize()

  const still = prefersStill()
  let pose = [...POSES.home]
  let target = POSES.home
  let draw = 1.3
  let gather = 0
  let sweep = 1.3
  let scroll = 0
  let time = 20
  let last = 0
  let raf = 0
  let show = null // the running gather, if any
  let morph = null // the picture on Interests, coming, changing or going
  let fat = 1, live = 0, ink = [0, 1], aimedAt = 0, picture = false
  let round = null // asks the page where the ring goes
  let ringTo = [0, 0], ringIs = [0, 0], spin = 0, at = { x: 0, y: 0, hx: 40, hy: 40, r: 40, spin: 0.02 }
  const mouse = { x: 0, y: 0, vx: 0, vy: 0, on: 0, push: 0, t: 0, }, burst = { x: 0, y: 0, age: 9 }
  let step = 0.016, calmed = [0, 0]

  const frame = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016)
    last = now
    time += dt
    step = dt
    if (round) at = round() || at
    spin += dt * at.spin
    for (const i of [0, 1]) ringIs[i] = clamp(ringIs[i] + Math.sign(ringTo[i] - ringIs[i]) * Math.min(dt / 0.46, Math.abs(ringTo[i] - ringIs[i])))
    mouse.push += (mouse.on - mouse.push) * (1 - Math.exp(-dt * 7))
    const calm = Math.exp(-dt * 9)
    mouse.vx *= calm; mouse.vy *= calm
    burst.age += dt
    if (show) show(now)
    if (morph) morph(now)
    const f = 1 - Math.exp(-dt * 3.2)
    for (let i = 0; i < 8; i++) pose[i] += (target[i] - pose[i]) * f
    scroll += (window.scrollY / H - scroll) * (1 - Math.exp(-dt * 6))
    paint()
    raf = requestAnimationFrame(frame)
  }

  const paint = () => {
    const { u } = prog
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.uniform2f(u.uRes, W, H)
    gl.uniform1f(u.uDpr, dpr)
    gl.uniform1f(u.uTime, time)
    gl.uniform1f(u.uCols, COLS)
    gl.uniform1f(u.uRows, ROWS)
    gl.uniform1f(u.uDraw, draw)
    gl.uniform1f(u.uGather, gather)
    gl.uniform1f(u.uScroll, scroll)
    gl.uniform1f(u.uSweep, sweep)
    gl.uniform1f(u.uFat, fat)
    gl.uniform1f(u.uLive, live)
    gl.uniform1f(u.uShift, window.scrollY - aimedAt)
    gl.uniform2f(u.uInk, ink[0], ink[1])
    gl.uniform1f(u.uDot, small ? 1.7 : clamp(W / 760, 1.7, 2.6))
    gl.uniform4f(u.uPose, pose[0], pose[1], pose[2], pose[3])
    gl.uniform4f(u.uLook, pose[4], pose[5], pose[6], pose[7])
    gl.uniform4f(u.uBox, at.x - W / 2, H / 2 - at.y, at.hx, at.hy)
    gl.uniform4f(u.uRing, at.r, spin, ringIs[0], ringIs[1])
    gl.uniform4f(u.uMouse, mouse.x - W / 2, H / 2 - mouse.y, mouse.push, step)
    gl.uniform2f(u.uMove, mouse.vx, -mouse.vy)
    gl.uniform2f(u.uCalm, calmed[0], calmed[1])
    gl.uniform3f(u.uBurst, burst.x - W / 2, H / 2 - burst.y, burst.age)
    gl.bindVertexArray(vaos[turn])
    gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER, 0, offs[1 - turn])
    gl.beginTransformFeedback(gl.POINTS)
    gl.drawArrays(gl.POINTS, 0, N)
    gl.endTransformFeedback()
    gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER, 0, null)
    turn = 1 - turn
  }

  const start = () => { if (!raf && !still) { last = performance.now(); raf = requestAnimationFrame(frame) } }
  const stop = () => { cancelAnimationFrame(raf); raf = 0 }
  const onVis = () => (document.hidden ? stop() : start())
  const onResize = () => { resize(); if (still) paint() }
  /* the cursor, or a finger being dragged */
  const move = (x, y) => {
    const now = performance.now(), dt = Math.max(8, now - mouse.t) / 1000
    if (dt < 0.12) { mouse.vx += ((x - mouse.x) / dt - mouse.vx) * 0.5; mouse.vy += ((y - mouse.y) / dt - mouse.vy) * 0.5 }
    const v = Math.hypot(mouse.vx, mouse.vy)
    if (v > 1900) { mouse.vx *= 1900 / v; mouse.vy *= 1900 / v }
    mouse.x = x; mouse.y = y; mouse.t = now; mouse.on = 1
  }
  const onMove = (e) => { if (e.pointerType !== 'touch') move(e.clientX, e.clientY) }
  const onTouch = (e) => move(e.touches[0].clientX, e.touches[0].clientY)
  const onAway = () => { mouse.on = 0 }
  const onOut = (e) => { if (!e.relatedTarget) mouse.on = 0 }
  const onDown = (e) => { burst.x = e.clientX; burst.y = e.clientY; burst.age = 0 }
  const hands = [['pointermove', onMove], ['pointerdown', onDown], ['touchstart', onTouch], ['touchmove', onTouch], ['touchend', onAway], ['touchcancel', onAway], ['blur', onAway], ['pointerout', onOut]]
  if (!still) for (const [k, fn] of hands) window.addEventListener(k, fn, { passive: true })

  const onLost = (e) => { e.preventDefault(); stop() }
  const onBack = () => { try { setup(); resize(); start() } catch { /* stay dark: the page works without it */ } }
  window.addEventListener('resize', onResize)
  document.addEventListener('visibilitychange', onVis)
  canvas.addEventListener('webglcontextlost', onLost)
  canvas.addEventListener('webglcontextrestored', onBack)
  start()

  const send = () => { gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, name); gl.bindBuffer(gl.ARRAY_BUFFER, null) }

  /* Spread the dots evenly over the letters. Both lists run left to right, so a dot on the left
     of the ribbon goes to a letter on the left and the paths never tangle. */
  const aimAt = (el) => {
    const box = el.getBoundingClientRect()
    if (!box.width) return false
    const s = 0.16
    const cw = Math.round(NAME.w * s), ch = Math.round(NAME.h * s)
    const c = document.createElement('canvas')
    c.width = cw; c.height = ch
    const x = c.getContext('2d', { willReadFrequently: true })
    x.scale(s, s)
    x.translate(0, NAME.top)
    for (const l of NAME.lines) { x.save(); x.translate(0, l.y); x.fill(new Path2D(l.d)); x.restore() }
    const px = x.getImageData(0, 0, cw, ch).data
    const inked = []
    for (let i = 0; i < cw; i++) for (let j = 0; j < ch; j++) if (px[(j * cw + i) * 4 + 3] > 128) inked.push(i, j)
    const total = inked.length / 2
    if (!total) return false
    const k = box.width / cw
    // dots in ribbon order by column, each ribbon taking its share of every column of ink
    const per = ROWS * COLS
    for (let d = 0; d < per; d++) for (let r = 0; r < 3; r++) {
      const at = Math.min(total - 1, Math.floor(((d * 3 + r + Math.random()) / N) * total))
      const id = r * per + d
      name[id * 3] = box.left + (inked[at * 2] + Math.random()) * k - W / 2
      name[id * 3 + 1] = H / 2 - (box.top + (inked[at * 2 + 1] + Math.random()) * k)
      name[id * 3 + 2] = 1
    }
    aimedAt = window.scrollY
    send()
    return true
  }

  /* first: the full opening. Otherwise a shorter gather when coming back to Home.
     onReveal fires when the dots are standing on the letters, which is when the real title fades in. */
  const form = (el, { first, onReveal }) => {
    if (still || !aimAt(el)) { onReveal(); return () => {} }
    ringTo = [0, 0]; round = null
    morph = null; picture = false; fat = 1; live = 0; ink = [0, 1]
    const T = first ? { draw: 520, from: 260, to: 960, hold: 1180, sweep: 740 } : { draw: 0, from: 0, to: 560, hold: 820, sweep: 430 }
    const RELEASE = 1900
    let told = false
    let t0 = performance.now()
    if (first) { pose = [...POSES.intro]; target = POSES.intro; draw = 0 }
    const tell = () => { if (!told) { told = true; target = POSES.home; onReveal() } }
    show = (now) => {
      const t = now - t0
      if (first) draw = smooth(t / T.draw) * 1.3
      gather = t < T.hold ? ease((t - T.from) / (T.to - T.from)) : 1 - smooth((t - T.hold - 160) / RELEASE)
      sweep = clamp((t - T.sweep) / 420) * 1.3
      if (t >= T.sweep) tell()
      if (t > T.hold + 160 + RELEASE) { gather = 0; draw = 1.3; sweep = 1.3; show = null }
    }
    // a background tab gets no frames, so never leave the title waiting on one
    const guard = setTimeout(tell, T.hold + 500)
    return () => { // skip, or the page was left early
      clearTimeout(guard)
      if (!told) { draw = 1.3; t0 = performance.now() - T.hold - 160 }
      tell()
    }
  }

  /* About four dots in ten leave the ribbon and stand on a grid in the shape of `drawing`. Called
     again with another drawing, the same dots walk across to it. */
  const shape = (el, drawing) => {
    if (still) return false
    const at = el.getBoundingClientRect()
    if (!at.width) return false
    const n = gridFor(at.width), cell = at.width / n, busy = ringIs[0] > 0.5, spots = cells(drawing, n)
    if (!spots.length) return false
    const to = new Float32Array(N * 3), per = ROWS * COLS, part = []
    for (let d = 0; d < per; d++) for (let r = 0; r < 3; r++) if ((d * 7 + r * 3) % 10 < 4) part.push(r * per + d)
    part.forEach((id, i) => {
      const [cx, cy] = spots[Math.floor((i / part.length) * spots.length)]
      to[id * 3] = at.left + (cx + 0.5) * cell + (Math.random() - 0.5) * 0.8 - W / 2
      to[id * 3 + 1] = H / 2 - (at.top + (cy + 0.5) * cell + (Math.random() - 0.5) * 0.8)
      to[id * 3 + 2] = 1
    })
    const t0 = performance.now()
    const walk = !busy && !show && gather > 0.35
    if (!walk) { show = null; draw = Math.max(draw, 1.3); gather = busy ? 1 : 0; name.set(to); send() }
    // the page may have scrolled since the last picture
    const from = walk ? name.slice() : null, moved = window.scrollY - aimedAt
    if (walk) for (const id of part) from[id * 3 + 1] += moved
    picture = true
    aimedAt = window.scrollY
    sweep = -1
    live = 1
    fat = (cell * 0.8) / ((small ? 1.7 : clamp(W / 760, 1.7, 2.6)) * 1.25)
    ink = [at.left / W, at.right / W]
    const g0 = gather
    morph = (now) => {
      const t = now - t0
      if (busy) { gather = 1; morph = null; return } // they are out on the ring, and come straight in from there
      if (!walk) { gather = smooth(t / 760); if (t > 760) morph = null; return }
      gather = g0 + (1 - g0) * clamp(t / 300)
      part.forEach((id, i) => {
        const late = ((i * 37) % 100) / 100
        const p = smooth((t - late * 260) / 640), loose = Math.sin(p * Math.PI) * 26
        const a = i * 2.399 // golden angle, so the dots loosen evenly in every direction
        name[id * 3] = from[id * 3] + (to[id * 3] - from[id * 3]) * p + Math.cos(a) * loose * late
        name[id * 3 + 1] = from[id * 3 + 1] + (to[id * 3 + 1] - from[id * 3 + 1]) * p + Math.sin(a) * loose * late
      })
      send()
      if (t > 920) morph = null
    }
    return true
  }
  const unshape = () => {
    if (!picture) return
    picture = false
    if (ringIs[0] > 0.5) gather = 0
    const g0 = gather, t0 = performance.now()
    morph = (now) => { const t = (now - t0) / 800; gather = g0 * (1 - smooth(t)); if (t >= 1) { gather = 0; sweep = 1.3; live = 0; fat = 1; ink = [0, 1]; morph = null } }
  }

  /* `where` is asked every frame for the ring's centre, half size, corner radius and speed. Pass
     nothing and the dots go home. `all` also takes the dots that draw pictures. */
  const ring = (where, all = true) => {
    if (still) return false
    round = where || null
    if (where && !ringIs[0] && !ringIs[1]) at = where() || at
    ringTo = where ? [all ? 1 : 0, 1] : [0, 0]
    return true
  }

  /* Leave the ring, or a picture, alone when the cursor goes over it. The ribbon always plays. */
  const calm = (onRing, onPicture) => { calmed = [onRing ? 1 : 0, onPicture ? 1 : 0] }

  return {
    shape, unshape, ring, calm,
    pose(key) { target = POSES[key] || POSES.home; if (still) { pose = [...target]; paint() } },
    /* pages other than Home: the ribbons are simply drawn in */
    open() { if (still) return; const t0 = performance.now(); draw = 0; show = (n) => { draw = smooth((n - t0) / 900) * 1.3; if (draw >= 1.3) show = null } },
    form,
    destroy() {
      stop()
      window.removeEventListener('resize', onResize)
      for (const [k, fn] of hands) window.removeEventListener(k, fn)
      document.removeEventListener('visibilitychange', onVis)
      canvas.removeEventListener('webglcontextlost', onLost)
      canvas.removeEventListener('webglcontextrestored', onBack)
    },
  }
}
