// =====================================================================
// detalhe.js — READ (um ponto) + DELETE
// URL esperada: detalhe.html?id=3
// =====================================================================

const id = lerParametro('id'); // no React: const { id } = useParams();

const elCarregando = document.getElementById('carregando');
const secaoErro = document.getElementById('secao-erro');
const elErro = document.getElementById('erro');
const secaoDetalhe = document.getElementById('secao-detalhe');

let ponto = null;

function mostrarErro(mensagem) {
  elErro.textContent = mensagem;
  mostrar(secaoErro, true);
}

function preencherTela() {
  document.title = `${ponto.name} · Ponto Geográfico`;
  document.getElementById('nome').textContent = ponto.name;
  document.getElementById('latitude').textContent = ponto.latitude;
  document.getElementById('longitude').textContent = ponto.longitude;
  document.getElementById('descricao').textContent = ponto.description || '—';
  document.getElementById('btn-editar').href = `formulario.html?id=${ponto.id}`;
  mostrar(secaoDetalhe, true);
}

async function carregar() {
  if (!id) {
    mostrar(elCarregando, false);
    mostrarErro('Nenhum ponto informado na URL.');
    return;
  }
  try {
    ponto = await buscarPonto(id);
    preencherTela();
  } catch (e) {
    mostrarErro(e.message);
  } finally {
    mostrar(elCarregando, false);
  }
}

document.getElementById('btn-excluir').addEventListener('click', async () => {
  if (!confirm(`Excluir "${ponto.name}"?`)) return;
  try {
    await excluirPonto(id);
    window.location.href = '../index.html'; // volta para a lista
  } catch (e) {
    alert('Erro ao excluir: ' + e.message);
  }
});

carregar();
