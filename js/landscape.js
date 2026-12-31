// A living "loss landscape" behind the hero, drawn with plain WebGL.
// The surface leans toward the pointer.
import { motion, reduced } from './motion.js';

const COLS = 170;
const ROWS = 74;

const vertex = `
attribute vec2 grid;
uniform float time, aspect, dpr;
uniform mediump float line;
uniform vec3 pointer;
varying float glow;
varying vec3 tint;
void main() {
  float x = (grid.x - 0.5) * 9.0;
  float z = grid.y * 7.0;
  float t = time * 0.35;
  float h = 0.34 * sin(x * 0.9 + t) * cos(z * 0.8 - t * 0.7)
          + 0.20 * sin(x * 1.9 - z * 1.1 + t * 1.3)
          + 0.10 * cos(x * 3.1 + z * 2.3 - t * 1.7);
  float d = distance(vec2(x, z), pointer.xy);
  h += pointer.z * (0.85 * exp(-d * d * 0.9) + 0.10 * sin(d * 5.0 - time * 4.0) * exp(-d * 0.7));
  float depth = z + 1.7;
  vec2 p = vec2(x / aspect * 1.25, h - 1.15) / depth * 1.75;
  gl_Position = vec4(p.x, p.y + 0.12, 0.0, 1.0);
  gl_PointSize = dpr * clamp(6.4 / depth, 1.2, 4.2);
  float near = smoothstep(0.0, 0.9, z);
  float far = 1.0 - smoothstep(4.0, 7.0, z);
  float sides = smoothstep(0.0, 0.1, grid.x) * smoothstep(1.0, 0.9, grid.x);
  float lift = smoothstep(-0.45, 0.65, h);
  tint = mix(vec3(0.21, 0.32, 0.96), vec3(0.88, 0.82, 0.66), lift);
  glow = near * far * sides * mix(0.35, 1.0, lift) * mix(1.0, 0.36, line);
}`;
const fragment = `
precision mediump float;
varying float glow;
varying vec3 tint;
uniform mediump float line;
void main() {
  float a = glow;
  if (line < 0.5) a *= smoothstep(0.5, 0.2, distance(gl_PointCoord, vec2(0.5)));
  gl_FragColor = vec4(tint * a, a);
}`;

export function setupLandscape() {
  const canvas = document.querySelector('.landscape');
  const hero = canvas.parentElement;
  const gl = canvas.getContext('webgl', { antialias: true, alpha: true, powerPreference: 'low-power' });
  if (!gl) return;

  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);

  const points = new Float32Array(COLS * ROWS * 2);
  for (let r = 0, i = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      points[i++] = c / (COLS - 1);
      points[i++] = (r / (ROWS - 1)) ** 1.25; // more rows near the viewer
    }
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
  const grid = gl.getAttribLocation(program, 'grid');
  gl.enableVertexAttribArray(grid);
  gl.vertexAttribPointer(grid, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const u = Object.fromEntries(['time', 'aspect', 'dpr', 'line', 'pointer'].map((n) => [n, gl.getUniformLocation(program, n)]));

  const aim = { x: 1.6, z: 2, on: 0 };
  const now = { x: 1.6, z: 2, on: 0 };
  let time = 4;
  let last = 0;
  let visible = true;
  let frame = 0;
  let aspect = 1;

  const draw = () => {
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(u.time, time);
    gl.uniform3f(u.pointer, now.x, now.z, now.on);
    gl.uniform1f(u.line, 1);
    for (let r = 0; r < ROWS; r += 2) gl.drawArrays(gl.LINE_STRIP, r * COLS, COLS);
    gl.uniform1f(u.line, 0);
    gl.drawArrays(gl.POINTS, 0, COLS * ROWS);
  };
  const tick = (t) => {
    const dt = Math.min(0.05, (t - (last || t)) / 1000);
    last = t;
    time += dt;
    const k = 1 - Math.exp(-dt * 4);
    for (const key of ['x', 'z', 'on']) now[key] += (aim[key] - now[key]) * k;
    draw();
    frame = requestAnimationFrame(tick);
  };
  const update = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
    if (visible && !motion.paused) frame = requestAnimationFrame(tick);
    else draw();
  };
  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, 1.75);
    canvas.width = canvas.clientWidth * dpr;
    canvas.height = canvas.clientHeight * dpr;
    aspect = canvas.width / canvas.height;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform1f(u.aspect, aspect);
    gl.uniform1f(u.dpr, dpr);
    if (!frame) draw();
  };

  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas);
  const watch = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  });
  watch.observe(canvas);
  motion.listeners.add(update);
  canvas.addEventListener('webglcontextlost', () => cancelAnimationFrame(frame));

  if (!reduced) {
    hero.addEventListener('pointermove', (e) => {
      const box = canvas.getBoundingClientRect();
      const nx = ((e.clientX - box.left) / box.width) * 2 - 1;
      const ny = (e.clientY - box.top) / box.height;
      aim.z = 0.6 + (1 - Math.min(1, Math.max(0, (ny - 0.3) / 0.7))) * 3.4;
      aim.x = (nx * aspect * (aim.z + 1.7)) / 1.25 / 1.75;
      aim.on = 1;
    });
    hero.addEventListener('pointerleave', () => (aim.on = 0));
  }
}
