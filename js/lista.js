const formBusca = document.getElementById('form-busca');
const campoBusca = document.getElementById('campo-busca');
const elCarregando = document.getElementById('carregando');
const elErro = document.getElementById('erro');
const elVazio = document.getElementById('vazio');
const tabela = document.getElementById('tabela');
const corpoTabela = document.getElementById('corpo-tabela');
let pontos = [];
function render(lista = pontos) {
  corpoTabela.innerHTML = '';

  lista.forEach((p) => {
    const tr = document.createElement('tr');
    const tdNome = document.createElement('td');
    const link = document.createElement('a');
    link.href = `pages/detalhe.html?id=${p.id}`;
    link.textContent = p.name;
    tdNome.appendChild(link);

    const tdDescricao = document.createElement('td');
    tdDescricao.textContent = p.description || '—';

    const tdLatitude = document.createElement('td');
    tdLatitude.textContent = p.latitude;

    const tdLongitude = document.createElement('td');
    tdLongitude.textContent = p.longitude;

    const tdAcoes = document.createElement('td');
    tdAcoes.className = 'acoes';

    const btnEditar = document.createElement('a');
    btnEditar.href = `pages/formulario.html?id=${p.id}`;
    btnEditar.className = 'botao';
    btnEditar.textContent = 'Editar';

    const btnExcluir = document.createElement('button');
    btnExcluir.className = 'botao-excluir';
    btnExcluir.textContent = 'Excluir';
    btnExcluir.addEventListener('click', () => handleExcluir(p.id, p.name));

    tdAcoes.append(btnEditar, btnExcluir);
    tr.append(tdNome, tdDescricao, tdLatitude, tdLongitude, tdAcoes);
    corpoTabela.appendChild(tr);
  });
  mostrar(tabela, lista.length > 0);
  mostrar(elVazio, lista.length === 0);
}
async function carregar() {
  try {
    mostrar(elCarregando, true);
    mostrar(elErro, false);
    mostrar(elVazio, false);
    mostrar(tabela, false);

    pontos = await listarPontos();
    render();
  } catch (e) {
    elErro.textContent = 'Não foi possível carregar os pontos. A API está rodando? (' + e.message + ')';
    mostrar(elErro, true);
  } finally {
    mostrar(elCarregando, false);
  }
}
async function handleExcluir(id, nome) {
  if (!confirm(`Excluir "${nome}"?`)) return;
  try {
    await excluirPonto(id);
    pontos = pontos.filter((p) => p.id !== id);
    render();
  } catch (e) {
    alert('Erro ao excluir: ' + e.message);
  }
}
formBusca.addEventListener('submit', (e) => {
  e.preventDefault(); 
  const termo = campoBusca.value.toLowerCase().trim();
  const filtrados = pontos.filter((p) => p.name.toLowerCase().includes(termo));
  render(filtrados);
});
carregar();
