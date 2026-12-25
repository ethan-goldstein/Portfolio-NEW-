/* Tiny WebGL2 helpers for the dot field. */
export function getGL(canvas, opts) {
  try {
    return canvas.getContext('webgl2', { antialias: false, depth: false, stencil: false, premultipliedAlpha: true, ...opts })
  } catch {
    return null
  }
}

export function program(gl, vert, frag, attribs = [], feedback = null) {
  const p = gl.createProgram()
  for (const [type, src] of [[gl.VERTEX_SHADER, vert], [gl.FRAGMENT_SHADER, frag]]) {
    const s = gl.createShader(type)
    gl.shaderSource(s, src)
    gl.compileShader(s)
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(s))
    gl.attachShader(p, s)
  }
  attribs.forEach((a, i) => gl.bindAttribLocation(p, i, a))
  if (feedback) gl.transformFeedbackVaryings(p, feedback, gl.INTERLEAVED_ATTRIBS)
  gl.linkProgram(p)
  if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(gl.getProgramInfoLog(p))
  const u = {}
  const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) || 0
  for (let i = 0; i < n; i++) {
    const name = gl.getActiveUniform(p, i).name.replace(/\[0\]$/, '')
    u[name] = gl.getUniformLocation(p, name)
  }
  return { p, u }
}

export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x))
export const ease = (x) => 1 - Math.pow(1 - clamp(x), 3)
export const smooth = (x) => { const t = clamp(x); return t * t * (3 - 2 * t) }

export const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
