const http = require('http');
const httpProxy = require('http-proxy');

const target = 'https://monogram-pbpu.onrender.com';
const proxy = httpProxy.createProxyServer({
  target: target,
  changeOrigin: true,
  ws: true,
  secure: true
});

proxy.on('error', (err, req, res) => {
  if (res.writeHead) {
    res.writeHead(502);
    res.end('Proxy error');
  }
});

const port = process.env.PORT || 8080;
const server = http.createServer((req, res) => {
  proxy.web(req, res);
});

server.on('upgrade', (req, socket, head) => {
  proxy.ws(req, socket, head);
});

server.listen(port, () => {
  console.log('Proxy running on port ' + port);
});
