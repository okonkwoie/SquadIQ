const http = require('http');
const https = require('https');

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET');

  const path = req.url;
  const target = 'https://fantasy.premierleague.com/api' + path;

  https.get(target, {
    headers: { 'User-Agent': 'Mozilla/5.0', 'Accept': 'application/json' }
  }, (proxyRes) => {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    proxyRes.pipe(res);
  }).on('error', (e) => {
    res.writeHead(500);
    res.end(JSON.stringify({ error: e.message }));
  });
});

server.listen(3001, () => console.log('FPL proxy running on port 3001'));
