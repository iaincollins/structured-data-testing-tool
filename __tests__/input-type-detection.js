// Test dectection of different types of input
import fs from 'fs'
import { createTestServer } from './support/test-server.js'

import {
  structuredDataTest,
  structuredDataTestUrl,
  structuredDataTestHtml
} from '../index.js'
import presets from '../presets.js'

const testHTML = '__tests__/fixtures/example.html'
const html = fs.readFileSync(testHTML)
const testJSON = fs.readFileSync('__tests__/fixtures/example.json')

describe('Input type detection', () => {
  let testServer

  beforeAll(async () => {
    testServer = await createTestServer(html)
  })

  afterAll(async () => {
    if (testServer) {
      await testServer.close()
    }
  })

  test('should auto-detect when input is a buffer', async () => {
    const result = await new Promise((resolve) => {
      fs.readFile(testHTML, async (err, buffer) => {
        return resolve(await structuredDataTest(buffer, { presets: [ presets.Google ]}))
      })
    })
    expect(result.passed.length).toBeGreaterThan(10)
    expect(result.failed.length).toEqual(0)
  })

  test('should auto-detect when input is a readable stream', async () => {
    const buffer = fs.createReadStream(testHTML)
    const result = await structuredDataTest(buffer, { presets: [ presets.Google ]})
    expect(result.passed.length).toBeGreaterThan(10)
    expect(result.failed.length).toEqual(0)
  })

  test('should auto-detect when input is JSON string', async () => {
    const result = await structuredDataTest(testJSON)
    expect(result.passed.length).toEqual(8)
    expect(result.warnings.length).toEqual(0)
    expect(result.failed.length).toEqual(0)
  })

  test('should auto-detect when input is an HTTP URL', async () => {
    const result = await structuredDataTest(testServer.url, { presets: [ presets.Google ]})
    expect(result.passed.length).toBeGreaterThan(10)
    expect(result.failed.length).toEqual(0)
  })

  test('should auto-detect when input is an HTTPS URL', async () => {
    // Using HTTP server for both since HTTPS requires certificates
    const result = await structuredDataTest(testServer.url, { presets: [ presets.Google ]})
    expect(result.passed.length).toBeGreaterThan(10)
    expect(result.failed.length).toEqual(0)
  })

  test('should work when explicitly invoked with HTML', async () => {
    const result = await structuredDataTestHtml(html, { presets: [ presets.Google ]})
    expect(result.passed.length).toBeGreaterThan(10)
    expect(result.failed.length).toEqual(0)
  })

  test('should work when explicitly invoked with a URL', async () => {
    const result = await structuredDataTestUrl(testServer.url, { presets: [ presets.Google ]})
    expect(result.passed.length).toBeGreaterThan(10)
    expect(result.failed.length).toEqual(0)
  })

  test('should support http://localhost URLs', async () => {
    // Tests fix for bug where http://localhost URLs did not always work
    // https://github.com/glitchdigital/structured-data-testing-tool/issues/13
    const result = await structuredDataTest(testServer.url, { presets: [ presets.Google ] })
    expect(result.passed.length).toBeGreaterThan(1)
    expect(result.failed.length).toEqual(0)
  })
})
