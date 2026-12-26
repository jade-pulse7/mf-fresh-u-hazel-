import fs from 'node:fs'

const inp = process.env.MAKEFUN_INPUT_DIR || '/input'
const out = process.env.MAKEFUN_OUTPUT_DIR || '/output'
const name = fs.readdirSync(inp)[0]
fs.mkdirSync(out, { recursive: true })
fs.writeFileSync(`${out}/${name.slice(0, -3)}.out`,
  fs.readFileSync(`${inp}/${name}`, 'utf8').split('\n').map(line => {
    const c = [...line]
    for (let i = 0; i + 1 < c.length; i += 2) [c[i], c[i + 1]] = [c[i + 1], c[i]]
    return c.join('')
  }).join('\n'))
