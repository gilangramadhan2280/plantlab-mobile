// Backend PlantLab: simpan API key di environment server, jangan di frontend.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { URL } = require('node:url');

const ROOT = __dirname;
const PORT = Number(process.env.PORT || 3000);
const API_KEY = process.env.OPENAI_API_KEY;
const MODEL = process.env.OPENAI_MODEL || 'gpt-6.2-sol';
const MIME = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.css':'text/css; charset=utf-8', '.json':'application/json; charset=utf-8', '.webmanifest':'application/manifest+json; charset=utf-8', '.txt':'text/plain; charset=utf-8' };

function send(res, status, data, type='application/json; charset=utf-8') {
  res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store', 'X-Content-Type-Options':'nosniff' });
  res.end(type.startsWith('application/json') ? JSON.stringify(data) : data);
}
function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = ''; req.on('data', chunk => { body += chunk; if (body.length > 12000) reject(new Error('Pesan terlalu panjang')); });
    req.on('end', () => { try { resolve(JSON.parse(body || '{}')); } catch { reject(new Error('Format JSON tidak valid')); } });
    req.on('error', reject);
  });
}
function outputText(payload) {
  if (typeof payload.output_text === 'string') return payload.output_text;
  const parts = [];
  for (const item of (payload.output || [])) for (const c of (item.content || [])) if (c.type === 'output_text' && c.text) parts.push(c.text);
  return parts.join('\n').trim();
}
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  if (req.method === 'GET' && url.pathname === '/api/health') return send(res, 200, { ok:true, aiConfigured:Boolean(API_KEY), model:MODEL });
  if (req.method === 'POST' && url.pathname === '/api/tutor') {
    try {
      const body = await readBody(req); const message = String(body.message || '').trim();
      if (!message) return send(res, 400, { error:'Pesan tidak boleh kosong.' });
      if (message.length > 2000) return send(res, 413, { error:'Pesan maksimal 2.000 karakter.' });
      if (!API_KEY) return send(res, 503, { error:'OPENAI_API_KEY belum diatur di server.' });
      const instructions = `Anda adalah PlantLab Tutor, asisten dosen untuk mata kuliah Struktur dan Perkembangan Tumbuhan. Jawab dalam bahasa Indonesia yang ilmiah, jelas, bertahap, dan sesuai tingkat mahasiswa. Fokus hanya pada pertumbuhan tumbuhan, jaringan meristem (apikal, lateral, interkalar), pertumbuhan primer dan sekunder, zona pertumbuhan akar, perkecambahan, pembelahan, pemanjangan, dan diferensiasi sel. Bedakan fakta ilmiah dari penyederhanaan model. Jika pertanyaan di luar topik, arahkan kembali dengan sopan. Jangan mengarang sumber atau hasil eksperimen.`;
      const response = await fetch('https://api.openai.com/v1/responses', {
        method:'POST', headers:{ 'Authorization':`Bearer ${API_KEY}`, 'Content-Type':'application/json' },
        body:JSON.stringify({ model:MODEL, instructions, input:message, max_output_tokens:650 })
      });
      const payload = await response.json();
      if (!response.ok) return send(res, 502, { error:payload.error?.message || 'Layanan AI mengembalikan kesalahan.' });
      const reply = outputText(payload);
      if (!reply) return send(res, 502, { error:'Tidak ada teks jawaban dari layanan AI.' });
      return send(res, 200, { reply, model:MODEL });
    } catch (err) { return send(res, 500, { error:err.message || 'Kesalahan server.' }); }
  }
  if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, { error:'Metode tidak diizinkan.' });
  let pathname = decodeURIComponent(url.pathname === '/' ? '/index.html' : url.pathname);
  const file = path.resolve(ROOT, '.' + pathname);
  if (!file.startsWith(ROOT + path.sep) && file !== path.join(ROOT,'index.html')) return send(res, 403, { error:'Akses ditolak.' });
  fs.readFile(file, (err, data) => {
    if (err) return send(res, 404, 'File tidak ditemukan.', 'text/plain; charset=utf-8');
    res.writeHead(200, { 'Content-Type':MIME[path.extname(file)] || 'application/octet-stream', 'X-Content-Type-Options':'nosniff' });
    if (req.method === 'HEAD') return res.end(); res.end(data);
  });
});
server.listen(PORT, '0.0.0.0', () => console.log(`PlantLab berjalan di http://localhost:${PORT}`));
