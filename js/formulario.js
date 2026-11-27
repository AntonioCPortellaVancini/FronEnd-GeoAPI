
const id = lerParametro('id');
const editando = Boolean(id);

const form = document.getElementById('form-ponto');
const titulo = document.getElementById('titulo');
const elErro = document.getElementById('erro');
const elCarregando = document.getElementById('carregando');
const secaoForm = document.getElementById('secao-form');
const btnSalvar = document.getElementById('btn-salvar');
const textoBotao = editando ? 'Salvar alterações' : 'Cadastrar';

function mostrarErro(mensagem) {
  elErro.textContent = mensagem;
  mostrar(elErro, Boolean(mensagem));
}
function preencherFormulario(ponto) {
  for (const campo of ['name', 'description', 'latitude', 'longitude']) {
    form.elements[campo].value = ponto[campo] ?? '';
  }
}
function lerFormulario() {
  const dados = Object.fromEntries(new FormData(form)); 
  return {
    ...dados,
    latitude: Number(dados.latitude),
    longitude: Number(dados.longitude)
  };
}

async function iniciar() {
  btnSalvar.textContent = textoBotao;

  if (!editando) {
    document.getElementById('link-novo')?.classList.add('ativo');
    mostrar(secaoForm, true);
    return;
  }

  titulo.textContent = `Editar ponto #${id}`;
  document.title = `Editar ponto #${id}`;
  mostrar(elCarregando, true);
  try {
    const ponto = await buscarPonto(id);
    preencherFormulario(ponto);
  } catch (e) {
    mostrarErro(e.message);
  } finally {
    mostrar(elCarregando, false);
    mostrar(secaoForm, true);
  }
}

form.addEventListener('submit', async (e) => {
  e.preventDefault(); 
  mostrarErro('');

  if (!form.elements.name.value.trim()) {
    mostrarErro('Informe o nome do ponto.');
    return;
  }

  const dados = lerFormulario();

  try {
    btnSalvar.disabled = true;
    btnSalvar.textContent = 'Salvando...';
    if (editando) {
      await atualizarPonto(id, dados);   
    } else {
      await criarPonto(dados);           
    }
    window.location.href = '../index.html';   
  } catch (e) {
    mostrarErro(e.message);
    btnSalvar.disabled = false;
    btnSalvar.textContent = textoBotao;
  }
});

iniciar();