import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('.', import.meta.url)));
const PORT = Number(process.env.PORT) || 5173;
const HOST = process.env.HOST || '127.0.0.1';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
};

function send(res, status, headers, body) {
  res.writeHead(status, headers);
  res.end(body);
}

function sendText(res, status, message) {
  send(res, status, { 'Content-Type': 'text/plain; charset=utf-8' }, message);
}

const server = createServer(async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    send(res, 405, { Allow: 'GET, HEAD', 'Content-Type': 'text/plain; charset=utf-8' }, 'Method Not Allowed');
    return;
  }

  try {
    const requestUrl = new URL(req.url || '/', 'http://localhost');
    let pathname;

    try {
      pathname = decodeURIComponent(requestUrl.pathname);
    } catch {
      sendText(res, 400, 'Bad Request');
      return;
    }

    if (pathname.includes('\0')) {
      sendText(res, 400, 'Bad Request');
      return;
    }

    const relativePath = pathname.replace(/^\/+/, '');
    let filePath = resolve(ROOT, relativePath);

    if (filePath !== ROOT && !filePath.startsWith(ROOT + sep)) {
      sendText(res, 403, 'Forbidden');
      return;
    }

    let info = await stat(filePath);
    if (info.isDirectory()) {
      filePath = join(filePath, 'index.html');
      info = await stat(filePath);
    }

    if (!info.isFile()) {
      sendText(res, 404, 'Not Found');
      return;
    }

    const body = await readFile(filePath);
    send(
      res,
      200,
      {
        'Content-Type': MIME_TYPES[extname(filePath).toLowerCase()] || 'application/octet-stream',
        'Content-Length': body.length,
        'Cache-Control': 'no-cache',
        'X-Content-Type-Options': 'nosniff',
      },
      req.method === 'HEAD' ? undefined : body
    );
  } catch (error) {
    if (error && (error.code === 'ENOENT' || error.code === 'ENOTDIR')) {
      sendText(res, 404, 'Not Found');
      return;
    }
    console.error(error);
    sendText(res, 500, 'Internal Server Error');
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Five Dots is running at http://localhost:${PORT}`);
  console.log(`Local address: http://${HOST}:${PORT}`);
});
