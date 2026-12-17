const http = require('http');
const httpProxy = require('http-proxy');

const target = 'https://monogram-pbpu.onrender.com';
const proxy = httpProxy.createProxyServer({
  target: target,
  changeOrigin: true,
  ws: true,
  secure: true,
  proxyTimeout: 60000,
  timeout: 60000
});

proxy.on('error', (err, req, res) => {
  console.error('Proxy error:', err.message);
  if (res && res.writeHead) {
    res.writeHead(502);
    res.end('Proxy error');
  }
});

const port = process.env.PORT || 8080;
const server = http.createServer((req, res) => {
  proxy.web(req, res);
});

// Keep-alive для быстрых повторных соединений
server.keepAliveTimeout = 65000;
server.headersTimeout = 66000;

server.on('upgrade', (req, socket, head) => {
  proxy.ws(req, socket, head);
});

server.on('error', (err) => {
  console.error('Server error:', err.message);
});

server.listen(port, () => {
  console.log('Proxy running on port ' + port + ', target: ' + target);
});
