const fs = require('fs')
const { structuredDataTest } = require('../index')

describe('Malformed JSON-LD', () => {
  test('should report parsing error when JSON-LD is malformed', async () => {
    const html = fs.readFileSync('__tests__/fixtures/malformed-jsonld.html')

    // When JSON-LD parsing fails, the test should fail
    const result = await structuredDataTest(html)
      .then(response => response)
      .catch(err => err.res)

    // Should have at least one failure due to JSON parsing error
    expect(result.failed.length).toBeGreaterThan(0)

    // Should have a specific error about JSON-LD parsing
    const jsonLdError = result.failed.find(test =>
      test.description && test.description.includes('JSON-LD parsing')
    )
    expect(jsonLdError).toBeDefined()
  })

  test('should reject promise with VALIDATION_FAILED when JSON-LD is malformed', async () => {
    const html = fs.readFileSync('__tests__/fixtures/malformed-jsonld.html')

    // Promise should reject with VALIDATION_FAILED error type
    await expect(structuredDataTest(html)).rejects.toMatchObject({
      type: 'VALIDATION_FAILED',
      message: 'Validation failed'
    })
  })

  test('should not crash when encountering malformed JSON-LD', async () => {
    const html = fs.readFileSync('__tests__/fixtures/malformed-jsonld.html')

    // This should not throw an unexpected error
    await expect(async () => {
      await structuredDataTest(html).catch(err => {
        // We expect a VALIDATION_FAILED error, not a crash
        expect(err.type).toBe('VALIDATION_FAILED')
      })
    }).not.toThrow()
  })

  test('should still pass when JSON-LD is valid', async () => {
    const validHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <script type="application/ld+json">
        {
          "@context": "http://schema.org",
          "@type": "Article",
          "headline": "Valid Article",
          "author": "John Doe",
          "datePublished": "2023-01-01"
        }
        </script>
      </head>
      <body><h1>Test</h1></body>
      </html>
    `

    const result = await structuredDataTest(validHtml)
      .then(response => response)
      .catch(err => err.res)

    // Should not have JSON-LD parsing errors
    const jsonLdError = result.failed.find(test =>
      test.description && test.description.includes('JSON-LD parsing')
    )
    expect(jsonLdError).toBeUndefined()
  })

  test('should process valid JSON-LD from 2nd script even when 1st script has invalid JSON', async () => {
    const html = fs.readFileSync('__tests__/fixtures/two-scripts-mixed.html')

    const result = await structuredDataTest(html)
      .then(response => response)
      .catch(err => err.res)

    // Should have exactly 1 JSON-LD parsing error (from script #1)
    const jsonLdErrors = result.failed.filter(test =>
      test.group === 'JSON-LD Parsing Errors'
    )
    expect(jsonLdErrors.length).toBe(1)
    expect(jsonLdErrors[0].test).toBe('JSON-LD script tag #1')
    expect(jsonLdErrors[0].description).toContain('Unexpected token')

    // Should have found the Article schema from the 2nd script
    expect(result.schemas).toContain('Article')
    expect(result.schemas.length).toBe(1)

    // Should have passing tests for the valid Article JSON-LD from 2nd script
    const articleTests = result.passed.filter(test =>
      test.schema === 'Article'
    )
    expect(articleTests.length).toBeGreaterThan(0)

    // Verify we extracted the correct data from the 2nd (valid) script
    expect(result.structuredData.jsonld.Article).toBeDefined()
    expect(result.structuredData.jsonld.Article.length).toBe(1)
    expect(result.structuredData.jsonld.Article[0].headline).toBe('This Article Should Be Found')
    expect(result.structuredData.jsonld.Article[0].author).toBe('Jane Doe')
    expect(result.structuredData.jsonld.Article[0].datePublished).toBe('2023-06-15')

    // Should have some passed tests and some failed tests (not all failed)
    expect(result.passed.length).toBeGreaterThan(0)
    expect(result.failed.length).toBeGreaterThan(0)
  })
})
