import {readFile} from 'node:fs/promises'
import {join} from 'node:path'

const htmlPath = join(process.cwd(), '.next/server/app/index.html')
const rscPath = join(process.cwd(), '.next/server/app/index.rsc')

const [html, rsc] = await Promise.all([readFile(htmlPath, 'utf8'), readFile(rscPath, 'utf8')])

const checks = [
  ['HTML contains bailout marker', html.includes('BAILOUT_TO_CLIENT_SIDE_RENDERING')],
  ['HTML contains Sanity API preconnect', html.includes('https://abc12345.api.sanity.io')],
  ['RSC payload references SanityLive', rsc.includes('"SanityLive"')],
  [
    'next-sanity client component uses next/dynamic ssr:false',
    await readFile('node_modules/next-sanity/dist/live/client-components/index.js', 'utf8').then(
      (source) => source.includes('dynamic') && source.includes('ssr: false'),
    ),
  ],
]

let failed = false
for (const [label, passed] of checks) {
  console.log(`${passed ? 'PASS' : 'FAIL'} ${label}`)
  failed ||= !passed
}

if (failed) {
  process.exitCode = 1
}
