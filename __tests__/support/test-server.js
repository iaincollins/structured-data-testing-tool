import http from 'http'

/**
 * Creates a simple HTTP server for testing with resource limits
 * @param {Buffer|string} responseBody - The HTML content to serve
 * @returns {Promise<{url: string, close: Function}>}
 */
export function createTestServer(responseBody) {
  return new Promise((resolve, reject) => {
    const connections = new Set()

    const server = http.createServer((req, res) => {
      res.writeHead(200, { 'Content-Type': 'text/html' })
      res.end(responseBody)
    })

    // Set 1 second timeout for requests
    server.timeout = 1000
    server.keepAliveTimeout = 1000
    server.headersTimeout = 1000

    // Track connections for forced cleanup
    server.on('connection', (conn) => {
      connections.add(conn)
      conn.on('close', () => connections.delete(conn))
    })

    server.listen(0, () => {  // Port 0 = random available port
      const port = server.address().port
      resolve({
        url: `http://localhost:${port}`,
        close: () => new Promise((resolve) => {
          // Force-close all active connections
          for (const conn of connections) {
            conn.destroy()
          }
          connections.clear()

          server.close(resolve)
        })
      })
    })

    server.on('error', reject)
  })
}
