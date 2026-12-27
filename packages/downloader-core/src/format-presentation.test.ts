import assert from 'node:assert/strict'
import { test } from 'node:test'
import { getFormatSizeBytes } from './format-presentation'

test('format size uses extractor values when available', () => {
  assert.equal(getFormatSizeBytes({ filesize: 1024, filesizeApprox: 2048, tbr: 100 }, 60), 1024)
  assert.equal(getFormatSizeBytes({ filesizeApprox: 2048, tbr: 100 }, 60), 2048)
})

test('format size estimates from bitrate and duration when the extractor omits it', () => {
  assert.equal(getFormatSizeBytes({ tbr: 800 }, 60), 6_000_000)
})

test('format size returns zero without a reported size or enough estimate data', () => {
  assert.equal(getFormatSizeBytes({ tbr: 0 }, 60), 0)
  assert.equal(getFormatSizeBytes({ tbr: 800 }, undefined), 0)
})
