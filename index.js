const express = require('express')
const fetch = require('node-fetch')
const app = express()

app.use((req, res) => {
  const target = req.query.url
  if (!target) return res.send('BetScout Proxy OK')

  fetch(target, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15',
      'Accept': 'application/json',
      'Accept-Language': 'fr-FR,fr;q=0.9',
      'Referer': 'https://www.sofascore.com/',
      'Origin': 'https://www.sofascore.com',
    }
  })
  .then(r => r.text())
  .then(body => {
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Content-Type', 'application/json')
    res.send(body)
  })
  .catch(err => res.status(500).json({ error: err.message }))
})

app.listen(process.env.PORT || 3000)
