import assert from 'node:assert/strict'
import { test } from 'node:test'
import { buildSingleVideoFormatSelector } from './format-selector'

test('format fallback stays at or below the selected resolution and container', () => {
  assert.equal(
    buildSingleVideoFormatSelector('398', { ext: 'mp4', height: 720, vcodec: 'avc1' }),
    '398+bestaudio[ext=m4a]/398+bestaudio/bestvideo[height<=720][ext=mp4]+bestaudio[ext=m4a]/bestvideo[height<=720][ext=mp4]+bestaudio/bestvideo[height<=720]+bestaudio/best[height<=720]'
  )
})

test('muxed formats retain a bounded fallback', () => {
  assert.equal(
    buildSingleVideoFormatSelector('22', {
      acodec: 'mp4a',
      ext: 'mp4',
      height: 720,
      vcodec: 'avc1'
    }),
    '22/bestvideo[height<=720][ext=mp4]+bestaudio[ext=m4a]/bestvideo[height<=720][ext=mp4]+bestaudio/bestvideo[height<=720]+bestaudio/best[height<=720]'
  )
})

test('missing metadata keeps the general best-available fallback', () => {
  assert.equal(
    buildSingleVideoFormatSelector('137', undefined),
    '137/bestvideo+bestaudio/best'
  )
})
