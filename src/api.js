export async function handleApi(req, res) {
  sendJson(res, 404, { ok: false, error: 'Not found' });
}

export function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}
