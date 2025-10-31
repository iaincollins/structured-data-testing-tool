import fs from 'fs'
import { jest } from '@jest/globals'

import {
  structuredDataTest,
  structuredDataTestUrl
} from '../index.js'
import presets from '../presets.js'

const testFile = '__tests__/fixtures/pending-properties.html'
const html = fs.readFileSync(testFile)

let structuredDataTestResult = null

describe('Should flag pending properties', () => {
  let fetchSpy

  beforeAll(async () => {
    fetchSpy = jest.spyOn(global, 'fetch').mockImplementation(() =>
      Promise.resolve({
        ok: true,
        text: () => Promise.resolve(html.toString())
      })
    )

    await structuredDataTest(html, { presets: [ presets.Google, presets.Twitter ]})
    .then(response => { structuredDataTestResult = response })
    .catch(err => { structuredDataTestResult = err.res })
  })

  afterAll(() => {
    if (fetchSpy) {
      fetchSpy.mockRestore()
    }
  })

  test('should warn when pending (draft) properties are found', async () => {
    const result = await structuredDataTest(html)
    .then(response => response)
    .catch(err => err.res)

    expect(result.schemas.length).toEqual(1)
    expect(result.passed.length).toBeGreaterThan(4)
    expect(result.warnings.length).toBeGreaterThan(0)
    expect(result.failed.length).toEqual(0)
  })

})
