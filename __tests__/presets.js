
import fs from 'fs'

import { structuredDataTest } from '../index.js'
import presets from '../presets.js'

const testFile = '__tests__/fixtures/example.html'
const html = fs.readFileSync(testFile)

describe('Preset tests', () => {
  test('should find all schemas when Google preset is specified', async () => {
    const result = await structuredDataTest(html, { presets: [ presets.Google ]})
    .then(response => response)
    .catch(err => err.res)

    expect(result.schemas.length).toBeGreaterThan(0)
  })

  test('should pass Twitter tests when Twitter presets is specified', async () => {
    const result = await structuredDataTest(html, { presets: [ presets.Twitter ]})
    .then(response => response)
    .catch(err => err.res)

    expect(result.passed.length).toBeGreaterThan(0)
  })

  test('should pass Facebook tests when Facebook presets is specified', async () => {
    const result = await structuredDataTest(html, { presets: [ presets.Facebook ]})
    .then(response => response)
    .catch(err => err.res)

    expect(result.passed.length).toBeGreaterThan(0)
  })

  test('should pass SocialMedia tests when SocialMedia preset is specified', async () => {
    const result = await structuredDataTest(html, { presets: [ presets.SocialMedia ]})
    .then(response => response)
    .catch(err => err.res)

    expect(result.passed.length).toBeGreaterThan(0)
  })

})
