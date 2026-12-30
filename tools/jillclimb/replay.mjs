// Cross-check the real Lua bearing and its look-ahead dots from a second
// implementation in world yards. Each guest fork resizes and turns in place.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { replay } from './engine.mjs'

const [flag, path, extra] = process.argv.slice(2)
if ((flag && (flag !== '--preview' || !path)) || extra) throw Error('Usage: replay.mjs [--preview PATH]')
const tracks = [
  [
    'Breakwater',
    [
      [0, 190],
      [0, 166],
      [90, 80],
      [96, 80],
      [165, 20],
    ],
  ],
  [
    'At the lock',
    [
      [95, 0],
      [100, 100],
      [100, 130],
      [122, 138],
      [45, 154],
    ],
  ],
  [
    'Dune road',
    [
      [-98, 0],
      [-109, 100],
      [-100, 130],
      [-140, 25],
      [-65, -75],
    ],
  ],
  [
    'Switchback',
    [
      [0, -170],
      [0, -116],
      [0, -67],
      [-37, -84],
      [-89, -95],
    ],
  ],
  [
    'Outer shoal',
    [
      [205, 77],
      [202, 70],
      [155, 65],
      [77, 72],
      [45, 150],
    ],
  ],
  [
    'Twin posts',
    [
      [98, 82],
      [98, 82],
      [120, 120],
      [18, 29],
      [89, -20],
    ],
  ],
]
const headings = [0, 45, 90, 135, 180, 225, 270, 315]
const sizes = [96, 140, 220, 360]
function project(points, side, degrees) {
  const [[a, b], [c, d]] = points
  const turnAngle = (Math.atan2(a * (d - b) - b * (c - a), a * (c - a) + b * (d - b)) * 180) / Math.PI
  const turn =
    a === c && b === d
      ? 'none'
      : Math.abs(turnAngle) <= 45
        ? 'straight'
        : Math.abs(turnAngle) >= 135
          ? 'back'
          : turnAngle > 0
            ? 'left'
            : 'right'
  const angle = (degrees * Math.PI) / 180
  const half = side / 2
  const map = points.map(([x, y]) => [
    ((x * Math.cos(angle) + y * Math.sin(angle)) * half) / 200,
    ((y * Math.cos(angle) - x * Math.sin(angle)) * half) / 200,
  ])
  const distance = ([x, y], [u, v]) => Math.sqrt((x - u) ** 2 + (y - v) ** 2)
  const center = [0, 0]
  const r = distance(map[0], center)
  const arrow = r > half - 11
  const head = arrow ? map[0].map((x) => (x * (half - 12)) / r) : map[0]
  const dots = []
  for (const dot of map.slice(1)) {
    const size = distance(dot, center)
    const visible =
      size >= 13 &&
      size <= half - 7 &&
      distance(dot, head) >= 16 &&
      !dots.some((old) => old && distance(old, dot) < 12)
    dots.push(visible ? dot : null)
  }
  return [turn, arrow, head, dots]
}
const cases = tracks.flatMap(([name, points]) => headings.map((angle) => ({ name, points, angle })))
const input = cases.flatMap(({ points, angle }) =>
  sizes.map((side) => [angle, side, ...points.flat()].join(' ')),
)
const reference = execFileSync('luajit', ['tests/navigation_replay.lua'], {
  cwd: new URL('../../', import.meta.url),
  input: input.join('\n') + '\n',
  encoding: 'utf8',
  timeout: 10000,
})
  .trim()
  .split('\n')
  .map((line) => JSON.parse(line))
assert.equal(reference.length, input.length)
const report = replay({
  setup: [
    project.toString(),
    'let track = null; let facing = 0; function resize(side) { return project(track,side,facing); }',
  ],
  branches: cases.map(({ name, angle, points }) => ({
    name: name + '-' + angle,
    expr: '(track=' + JSON.stringify(points) + ',facing=' + angle + ',[resize(96),resize(140)])',
    then: '[resize(220),resize(360)]',
  })),
})
function compare(actual, expected, name) {
  if (Array.isArray(expected)) {
    assert.ok(Array.isArray(actual), name)
    assert.equal(actual.length, expected.length, name)
    expected.forEach((value, i) => compare(actual[i], value, name))
  } else if (typeof expected === 'number')
    assert.ok(Math.abs(actual - expected) < 0.00001, name + ' ' + actual + ' vs ' + expected)
  else assert.equal(actual, expected, name)
}
const records = report.rows.map(({ value, next, name }, i) => {
  const native = reference.slice(i * sizes.length, (i + 1) * sizes.length)
  compare([...value, ...next], native, name)
  return native
})
if (path) {
  const template = readFileSync(new URL('./bearing.html', import.meta.url), 'utf8')
  writeFileSync(
    path,
    template.replace('__PREVIEW_DATA__', () =>
      JSON.stringify({ tracks, headings, sizes, records }).replaceAll('<', '\\u003c'),
    ),
    { flag: 'wx' },
  )
}
console.log(
  'Lua and Jillclimb agree on',
  input.length,
  'views,',
  report.rows.length,
  'restored routes and',
  reference.length * 4,
  'dot decisions.',
)
