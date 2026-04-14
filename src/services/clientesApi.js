const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080').replace(/\/$/, '');
const BASE_URL = `${API_BASE_URL}/clientes`;

async function toJsonOrThrow(response, action) {
  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Erro ao ${action}: ${response.status} ${text}`);
  }

  if (response.status === 204) return null;

  const contentType = response.headers.get('content-type') ?? '';
  if (!contentType.includes('application/json')) {
    const text = await response.text();
    throw new Error(
      `Resposta inesperada ao ${action}: esperado JSON, recebido "${contentType || 'desconhecido'}". ` +
        'Confirme se o backend está rodando e se VITE_API_BASE_URL está correto.',
    );
  }

  return response.json();
}

export function listarClientes(busca = '') {
  const params = new URLSearchParams();
  if (busca) params.set('busca', busca);
  const queryString = params.toString();
  const url = queryString ? `${BASE_URL}?${queryString}` : BASE_URL;
  return fetch(url).then((res) => toJsonOrThrow(res, 'listar clientes'));
}

export function obterCliente(id) {
  return fetch(`${BASE_URL}/${id}`).then((res) => toJsonOrThrow(res, 'buscar cliente'));
}

export function criarCliente(payload) {
  return fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  }).then((res) => toJsonOrThrow(res, 'salvar cliente'));
}

export function atualizarCliente(id, payload) {
  return fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  }).then((res) => toJsonOrThrow(res, 'atualizar cliente'));
}

export function removerCliente(id) {
  return fetch(`${BASE_URL}/${id}`, { method: 'DELETE' }).then((res) =>
    toJsonOrThrow(res, 'remover cliente'),
  );
}
