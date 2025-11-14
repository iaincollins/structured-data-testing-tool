const { structuredDataTestHtml } = require('../index')
const presets = require('../presets')

describe('Article Image URL Validation (Issue #22)', () => {
  test('should fail when Article image is an ImageObject without url', async () => {
    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <script type="application/ld+json">
        {
          "@context": "https://schema.org",
          "@type": "Article",
          "headline": "Test Article",
          "author": {
            "@type": "Person",
            "name": "John Doe"
          },
          "datePublished": "2023-01-01",
          "image": {
            "@type": "ImageObject"
          },
          "publisher": {
            "@type": "Organization",
            "name": "Test Publisher",
            "logo": {
              "@type": "ImageObject",
              "url": "https://example.com/logo.jpg"
            }
          }
        }
        </script>
      </head>
      <body><h1>Test</h1></body>
      </html>
    `

    const result = await structuredDataTestHtml(html, { presets: [presets.Google] })
      .then(response => response)
      .catch(err => err.res || err)

    // Should have failures
    expect(result.failed.length).toBeGreaterThan(0)

    // Should specifically fail on image.url
    const imageUrlFailure = result.failed.find(test =>
      test.test.includes('image.url')
    )
    expect(imageUrlFailure).toBeDefined()
    expect(imageUrlFailure.groups).toContain('Article')
  })

  test('should pass when Article image is an ImageObject with url', async () => {
    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <script type="application/ld+json">
        {
          "@context": "https://schema.org",
          "@type": "Article",
          "headline": "Test Article",
          "author": {
            "@type": "Person",
            "name": "John Doe"
          },
          "datePublished": "2023-01-01",
          "dateModified": "2023-01-02",
          "mainEntityOfPage": "https://example.com/article",
          "image": {
            "@type": "ImageObject",
            "url": "https://example.com/image.jpg"
          },
          "publisher": {
            "@type": "Organization",
            "name": "Test Publisher",
            "logo": {
              "@type": "ImageObject",
              "url": "https://example.com/logo.jpg"
            }
          }
        }
        </script>
      </head>
      <body><h1>Test</h1></body>
      </html>
    `

    const result = await structuredDataTestHtml(html, { presets: [presets.Google] })
      .then(response => response)
      .catch(err => err.res || err)

    // Should have the image.url test pass
    const imageUrlTest = result.passed.find(test =>
      test.test.includes('image.url')
    )
    expect(imageUrlTest).toBeDefined()
  })

  test('should fail when Article publisher.logo is an ImageObject without url', async () => {
    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <script type="application/ld+json">
        {
          "@context": "https://schema.org",
          "@type": "Article",
          "headline": "Test Article",
          "author": {
            "@type": "Person",
            "name": "John Doe"
          },
          "datePublished": "2023-01-01",
          "image": {
            "@type": "ImageObject",
            "url": "https://example.com/image.jpg"
          },
          "publisher": {
            "@type": "Organization",
            "name": "Test Publisher",
            "logo": {
              "@type": "ImageObject"
            }
          }
        }
        </script>
      </head>
      <body><h1>Test</h1></body>
      </html>
    `

    const result = await structuredDataTestHtml(html, { presets: [presets.Google] })
      .then(response => response)
      .catch(err => err.res || err)

    // Should specifically fail on publisher.logo.url
    const logoUrlFailure = result.failed.find(test =>
      test.test.includes('publisher.logo.url')
    )
    expect(logoUrlFailure).toBeDefined()
    expect(logoUrlFailure.groups).toContain('Article')
  })
})
