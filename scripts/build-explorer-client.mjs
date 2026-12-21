#!/usr/bin/env node
/**
 * Build the Meideng Astr Explorer browser artifact.
 *
 * Source:  src/client/entry.js
 * Output:  client.js  (served by DSH's Client module loader)
 *
 * React stays external and comes from DSH's shared module table at runtime.
 * marked, DOMPurify and highlight.js are bundled into the artifact, so the
 * installed plugin needs no runtime dependency resolution in the browser.
 */

import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '..')
const entry = path.join(root, 'src', 'client', 'entry.js')
const output = path.join(root, 'client.js')
const packageName = '@yixikkjkj/dsh-meideng-astr-explorer'

// `--wrap <file>` wraps an IIFE already produced by the esbuild CLI. It is
// useful in sandboxed hosts where this Node process may not spawn esbuild's
// child service; ordinary builds need no argument.
const wrapIndex = process.argv.indexOf('--wrap')
let bundle
if (wrapIndex >= 0) {
  const wrapped = process.argv[wrapIndex + 1]
  if (wrapped === undefined) throw new Error('--wrap needs the path to an esbuild IIFE output')
  bundle = await readFile(path.resolve(root, wrapped), 'utf8')
} else {
  const result = await build({
    absWorkingDir: root,
    entryPoints: [entry],
    outfile: path.join(root, 'client.bundle.tmp.js'),
    bundle: true,
    write: false,
    format: 'iife',
    globalName: '__astrExplorerBundle',
    platform: 'browser',
    target: ['es2022'],
    charset: 'utf8',
    minify: true,
    legalComments: 'eof',
    external: ['react'],
    logLevel: 'warning',
  })
  if (result.outputFiles.length !== 1) {
    throw new Error(`Expected one esbuild output, received ${result.outputFiles.length}`)
  }
  bundle = result.outputFiles[0].text
}
if (!/\(\s*["']react["']\s*\)/.test(bundle)) {
  throw new Error('Build contract broke: the Client factory no longer requests DSH\'s shared react module')
}

const artifact = [
  '/**',
  ' * Meideng Astr Explorer — generated DSH Client bundle.',
  ' * Source: src/client/entry.js',
  ' * Rebuild: npm run build',
  ' * Bundled third-party licenses: THIRD_PARTY_NOTICES/.',
  ' */',
  'window.__ModuleLoader__.load({',
  `  id: '${packageName}',`,
  '  factory(require) {',
  bundle.trimEnd(),
  '    return __astrExplorerBundle.createPlugin(require);',
  '  },',
  '})',
  '',
].join('\n')

const previous = await readFile(output, 'utf8').catch(() => '')
if (previous !== artifact) {
  await writeFile(output, artifact, 'utf8')
  process.stdout.write(`Built ${path.relative(root, output)} (${Buffer.byteLength(artifact, 'utf8')} bytes)\n`)
} else {
  process.stdout.write(`${path.relative(root, output)} is already up to date\n`)
}
