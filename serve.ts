// Local static play server; Node 22.18+, no installed packages.
import { createServer } from 'node:http';
import { createReadStream, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { extname, resolve, sep } from 'node:path';

const root = fileURLToPath(new URL('./game/', import.meta.url));
const index = process.argv.indexOf('--port');
const port = index < 0 ? 8080 : Number(process.argv[index + 1]);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Port must be a whole number from 1 to 65535.');
const types: Record<string, string> = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png' };
createServer((request, response) => {
  let path: string;
  try { path = decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname); }
  catch { response.writeHead(400).end('Invalid path'); return; }
  const target = resolve(root, '.' + (path.endsWith('/') ? path + 'index.html' : path));
  if (!target.startsWith(root.endsWith(sep) ? root : root + sep)) { response.writeHead(403).end('Outside game directory'); return; }
  try {
    if (!statSync(target).isFile()) throw new Error('Not a file');
    response.writeHead(200, { 'content-type': (types[extname(target)] ?? 'application/octet-stream') + '; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' });
    createReadStream(target).pipe(response);
  } catch { response.writeHead(404).end('Not found'); }
}).listen(port, '127.0.0.1', () => console.log(`Adventure available at http://localhost:${port}`));
