const http = require('http')
const https = require('https')
const url = require('url')

const server = http.createServer((req, res) => {
  const parsed = url.parse(req.url, true)
  const target = parsed.query.url

  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS')
  res.setHeader('Content-Type', 'application/json')

  if (!target) {
    res.end(JSON.stringify({ status: 'BetScout Proxy OK' }))
    return
  }

  const options = {
    headers: {
      'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15',
      'Accept': 'application/json',
      'Accept-Language': 'fr-FR,fr;q=0.9',
      'Referer': 'https://www.sofascore.com/',
      'Origin': 'https://www.sofascore.com',
      'Cache-Control': 'no-cache',
    }
  }

  https.get(target, options, (r) => {
    let data = ''
    r.on('data', chunk => data += chunk)
    r.on('end', () => res.end(data))
  }).on('error', (e) => {
    res.end(JSON.stringify({ error: e.message }))
  })
})

server.listen(process.env.PORT || 3000, () => {
  console.log('BetScout proxy running')
})
