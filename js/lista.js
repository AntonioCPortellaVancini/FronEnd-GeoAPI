// =====================================================================
// lista.js — READ (lista) + busca + DELETE
// =====================================================================

// 1) Pegamos os elementos da tela uma vez só
const formBusca = document.getElementById('form-busca');
const campoBusca = document.getElementById('campo-busca');
const elCarregando = document.getElementById('carregando');
const elErro = document.getElementById('erro');
const elVazio = document.getElementById('vazio');
const tabela = document.getElementById('tabela');
const corpoTabela = document.getElementById('corpo-tabela');

// 2) "Estado" da tela: no React era useState; aqui é uma variável comum
let pontos = [];

// 3) Desenha a tabela a partir do array pontos
//    (no React a tela se atualizava sozinha; aqui chamamos render() na mão)
function render(lista = pontos) {
  corpoTabela.innerHTML = '';

  lista.forEach((p) => {
    const tr = document.createElement('tr');

    // Criamos as células com textContent (e não innerHTML) para que um
    // nome como "<script>" apareça como texto e não vire HTML.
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

  // Renderização condicional: tabela só aparece se tiver ponto
  mostrar(tabela, lista.length > 0);
  mostrar(elVazio, lista.length === 0);
}

// 4) Busca os dados na API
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

// 5) DELETE
async function handleExcluir(id, nome) {
  if (!confirm(`Excluir "${nome}"?`)) return;
  try {
    await excluirPonto(id);
    // Atualiza o array sem buscar tudo da API de novo, e redesenha
    pontos = pontos.filter((p) => p.id !== id);
    render();
  } catch (e) {
    alert('Erro ao excluir: ' + e.message);
  }
}

// 6) Busca por nome
formBusca.addEventListener('submit', (e) => {
  e.preventDefault(); // impede o navegador de recarregar a página
  const termo = campoBusca.value.toLowerCase().trim();
  const filtrados = pontos.filter((p) => p.name.toLowerCase().includes(termo));
  render(filtrados);
});

// 7) Equivalente ao useEffect(..., []): roda uma vez quando a página abre
carregar();
