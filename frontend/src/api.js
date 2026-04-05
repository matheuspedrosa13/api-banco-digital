const BASE = 'http://localhost:8080/api/v1/contas'

async function request(url, method = 'GET', body = null) {
  const opts = { method, headers: { 'Content-Type': 'application/json' } }
  if (body) opts.body = JSON.stringify(body)
  const r = await fetch(url, opts)
  const data = await r.json()
  return { ok: r.ok, data, status: r.status }
}

export const api = {
  listar: () => request(BASE),
  buscar: (num) => request(`${BASE}/${num}`),
  criar: (body) => request(BASE, 'POST', body),
  depositar: (num, body) => request(`${BASE}/${num}/depositar`, 'POST', body),
  sacar: (num, body) => request(`${BASE}/${num}/sacar`, 'POST', body),
  transferir: (num, body) => request(`${BASE}/${num}/transferir`, 'POST', body),
  extrato: (num) => request(`${BASE}/${num}/extrato`),
}
