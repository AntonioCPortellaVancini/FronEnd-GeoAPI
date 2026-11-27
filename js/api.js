// =====================================================================
// api.js — toda conversa com o backend fica concentrada aqui.
// As páginas só chamam estas funções, sem saber detalhes de fetch/URL.
// (Mesma ideia do services/api.js do React, só que sem import/export:
//  as funções ficam disponíveis "globalmente" para os outros scripts.)
// =====================================================================
const API_URL = 'https://geopoint-6x4u.onrender.com';

async function requisicao(caminho, opcoes = {}) {
  const resposta = await fetch(`${API_URL}${caminho}`, {
    headers: { 'Content-Type': 'application/json' },
    ...opcoes
  });

  // fetch NÃO lança erro em 404/400/500 -> precisamos verificar resposta.ok
  if (!resposta.ok) {
    const corpo = await resposta.json().catch(() => ({}));
    const mensagem = corpo.message || corpo.error || corpo.erro || corpo.erros?.join(', ') || `Erro ${resposta.status}`;
    throw new Error(mensagem);
  }

  // DELETE devolve 204 (sem corpo)
  if (resposta.status === 204) return null;
  return resposta.json();
}

// Criadas via const com arrow function (exatamente como o professor fez na aula)
const listarPontos = () => requisicao('/api/points');

const buscarPonto = (id) => requisicao(`/api/points/${id}`);

const criarPonto = (ponto) =>
  requisicao('/api/points', { method: 'POST', body: JSON.stringify(ponto) });

const atualizarPonto = (id, ponto) =>
  requisicao(`/api/points/${id}`, { method: 'PUT', body: JSON.stringify(ponto) });

const excluirPonto = (id) =>
  requisicao(`/api/points/${id}`, { method: 'DELETE' });

// ---------- Utilitários usados pelas páginas ----------

// Lê um parâmetro da URL. Ex.: detalhe.html?id=3 -> lerParametro('id') === '3'
// (No React isso era o useParams(); aqui usamos a "query string".)
function lerParametro(nome) {
  return new URLSearchParams(window.location.search).get(nome);
}

// Mostra ou esconde um elemento (substitui a renderização condicional do JSX)
function mostrar(elemento, visivel) {
  elemento.classList.toggle('escondido', !visivel);
}
