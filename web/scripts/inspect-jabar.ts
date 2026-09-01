import fs from 'node:fs'

const raw = fs.readFileSync('scripts/tmp/west-java.json', 'utf8')
const data = JSON.parse(raw)
console.log('isArray', Array.isArray(data), 'len', Array.isArray(data) ? data.length : null)
if (!Array.isArray(data)) {
  console.log('keys', Object.keys(data).slice(0, 20))
}
const sample = Array.isArray(data) ? data[0] : Object.values(data)[0]
console.log(JSON.stringify(sample, null, 2).slice(0, 2000))

const texts = JSON.stringify(data).match(/Cirebon/gi)
console.log('Cirebon mentions', texts?.length)
