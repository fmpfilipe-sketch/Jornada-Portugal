// Servidor local para ensaiar ou apresentar sem Vercel (mesma rede Wi-Fi).
// Uso: node server.js   (opcional: PORT=8080 PRESENTER_KEY=segredo node server.js)
const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const ROOT = __dirname;
const PORT = Number(process.env.PORT) || 3000;
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.json': 'application/json' };
const API = { state: require('./api/state'), vote: require('./api/vote'), ping: require('./api/ping'), control: require('./api/control') };

http.createServer((req, res) => {
  const u = new URL(req.url, 'http://x');
  const m = u.pathname.match(/^\/api\/(\w+)$/);
  if (m) {
    const h = API[m[1]];
    if (!h) { res.statusCode = 404; return res.end('{}'); }
    req.query = Object.fromEntries(u.searchParams);
    return h(req, res);
  }
  let p = decodeURIComponent(u.pathname);
  if (p === '/') p = '/index.html';
  if (!path.extname(p)) p += '.html';
  const file = path.normalize(path.join(ROOT, p));
  if (!file.startsWith(ROOT) || /[\\/](api|node_modules)[\\/]/.test(file.slice(ROOT.length))) { res.statusCode = 403; return res.end(); }
  fs.readFile(file, (err, data) => {
    if (err) { res.statusCode = 404; return res.end('Não encontrado'); }
    res.setHeader('Content-Type', TYPES[path.extname(file)] || 'application/octet-stream');
    res.end(data);
  });
}).listen(PORT, () => {
  const ips = [];
  for (const list of Object.values(os.networkInterfaces())) for (const n of list || []) if (n.family === 'IPv4' && !n.internal) ips.push(n.address);
  console.log('\nApresentação a correr.');
  console.log('  Palco:    http://localhost:' + PORT + '/palco');
  console.log('  Comando:  http://localhost:' + PORT + '/comando');
  ips.forEach(ip => console.log('  Público:  http://' + ip + ':' + PORT + '/'));
  console.log('  Chave do apresentador: ' + (process.env.PRESENTER_KEY || '1234') + '\n');
});
