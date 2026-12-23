let todosJogos = [];
let filtroAtual = 'todos';

const telaLogin = document.getElementById('telaLogin');
const conteudoPlataforma = document.getElementById('conteudoPlataforma');
const tabLogin = document.getElementById('tabLogin');
const tabCadastro = document.getElementById('tabCadastro');
const formLogin = document.getElementById('formLogin');
const formCadastro = document.getElementById('formCadastro');
const authErro = document.getElementById('authErro');
const nomeUsuarioLogado = document.getElementById('nomeUsuarioLogado');

const gridJogos = document.getElementById('gridJogos');
const campoBusca = document.getElementById('campoBusca');
const botoesFiltro = document.querySelectorAll('.filtro-btn');
const modalLeitura = document.getElementById('modalLeitura');
const modalCadastro = document.getElementById('modalCadastro');

// Tenta extensões alternativas caso o ficheiro em public/img/ não seja .jpg
function tratarErroImagem(imgEl) {
  const atual = imgEl.getAttribute('src') || '';
  const tentadas = Number(imgEl.dataset.tentativa || 0);
  const extensoes = ['.png', '.webp', '.jpeg'];

  if (tentadas < extensoes.length) {
    const base = atual.replace(/\.(jpg|jpeg|png|webp)(\?.*)?$/i, '');
    imgEl.dataset.tentativa = String(tentadas + 1);
    imgEl.src = `${base}${extensoes[tentadas]}`;
    return;
  }

  imgEl.onerror = null;
  imgEl.src = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="400" viewBox="0 0 800 400">
      <rect width="800" height="400" fill="#141824"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#94a3b8" font-family="sans-serif" font-size="24">Sem capa em public/img</text>
    </svg>`
  );
}

function mostrarErroAuth(mensagem) {
  authErro.textContent = mensagem;
  authErro.style.display = 'block';
}

function limparErroAuth() {
  authErro.textContent = '';
  authErro.style.display = 'none';
}

function entrarNaPlataforma(usuario) {
  localStorage.setItem('nexus_usuario', JSON.stringify(usuario));
  nomeUsuarioLogado.textContent = `👤 ${usuario.nome}`;
  telaLogin.style.display = 'none';
  conteudoPlataforma.style.display = 'block';
  carregarJogos();
}

function sairDaPlataforma() {
  localStorage.removeItem('nexus_usuario');
  conteudoPlataforma.style.display = 'none';
  telaLogin.style.display = 'flex';
  formLogin.reset();
  formCadastro.reset();
  limparErroAuth();
}

tabLogin.addEventListener('click', () => {
  tabLogin.classList.add('ativo');
  tabCadastro.classList.remove('ativo');
  formLogin.style.display = 'flex';
  formCadastro.style.display = 'none';
  limparErroAuth();
});

tabCadastro.addEventListener('click', () => {
  tabCadastro.classList.add('ativo');
  tabLogin.classList.remove('ativo');
  formCadastro.style.display = 'flex';
  formLogin.style.display = 'none';
  limparErroAuth();
});

formLogin.addEventListener('submit', async (e) => {
  e.preventDefault();
  limparErroAuth();

  const email = document.getElementById('loginEmail').value;
  const senha = document.getElementById('loginSenha').value;

  try {
    const resposta = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, senha })
    });

    const dados = await resposta.json();
    if (!resposta.ok) {
      return mostrarErroAuth(dados.erro || 'Erro ao fazer login.');
    }

    entrarNaPlataforma(dados);
  } catch {
    mostrarErroAuth('Erro de conexão com o servidor.');
  }
});

formCadastro.addEventListener('submit', async (e) => {
  e.preventDefault();
  limparErroAuth();

  const nome = document.getElementById('cadNome').value;
  const email = document.getElementById('cadEmail').value;
  const senha = document.getElementById('cadSenha').value;

  try {
    const resposta = await fetch('/api/cadastro', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nome, email, senha })
    });

    const dados = await resposta.json();
    if (!resposta.ok) {
      return mostrarErroAuth(dados.erro || 'Erro ao criar conta.');
    }

    entrarNaPlataforma(dados);
  } catch {
    mostrarErroAuth('Erro de conexão com o servidor.');
  }
});

document.getElementById('btnSair').addEventListener('click', sairDaPlataforma);

async function carregarJogos() {
  try {
    const resposta = await fetch('/api/jogos');
    todosJogos = await resposta.json();
    renderizarJogos();
  } catch (erro) {
    console.error('Erro ao carregar jogos:', erro);
  }
}

function renderizarJogos() {
  const termoBusca = campoBusca.value.toLowerCase().trim();

  const jogosFiltrados = todosJogos.filter((jogo) => {
    const bateBusca =
      jogo.titulo.toLowerCase().includes(termoBusca) ||
      jogo.resumo.toLowerCase().includes(termoBusca);

    if (!bateBusca) return false;
    if (filtroAtual === 'todos') return true;
    if (filtroAtual === 'famosos') return jogo.famoso === true;
    return jogo.categoria === filtroAtual;
  });

  if (jogosFiltrados.length === 0) {
    gridJogos.innerHTML = `<p style="color: #94a3b8; grid-column: 1/-1; text-align: center;">Nenhum jogo encontrado nessa categoria.</p>`;
    return;
  }

  gridJogos.innerHTML = jogosFiltrados.map((jogo) => `
    <article class="card-jogo">
      <div class="card-img-wrapper">
        <img src="${jogo.imagem}" alt="${jogo.titulo}" onerror="tratarErroImagem(this)" />
        <span class="nota-badge">⭐ ${Number(jogo.nota).toFixed(1)}</span>
      </div>
      <div class="card-body">
        <div class="card-tags">
          <span class="tag tag-${jogo.categoria}">${jogo.categoria}</span>
          ${jogo.famoso ? '<span class="tag tag-famoso">🔥 Mais Famoso</span>' : ''}
        </div>
        <h3>${jogo.titulo}</h3>
        <p class="card-resumo">${jogo.resumo}</p>
        <div class="card-footer">
          <button class="btn-ler" type="button" onclick="abrirLeitura(${jogo.id})">Ler sobre o jogo</button>
          <button class="btn-excluir" type="button" onclick="excluirJogo(${jogo.id})">Excluir</button>
        </div>
      </div>
    </article>
  `).join('');
}

botoesFiltro.forEach((btn) => {
  btn.addEventListener('click', () => {
    botoesFiltro.forEach((b) => b.classList.remove('ativo'));
    btn.classList.add('ativo');
    filtroAtual = btn.dataset.filtro;
    renderizarJogos();
  });
});

campoBusca.addEventListener('input', renderizarJogos);

window.abrirLeitura = function (id) {
  const jogo = todosJogos.find((j) => j.id === id);
  if (!jogo) return;

  const imgModal = document.getElementById('leituraImagem');
  imgModal.dataset.tentativa = '0';
  imgModal.onerror = () => tratarErroImagem(imgModal);
  imgModal.src = jogo.imagem;

  document.getElementById('leituraTitulo').textContent = jogo.titulo;
  document.getElementById('leituraPlataforma').textContent = jogo.plataforma;
  document.getElementById('leituraTexto').textContent = jogo.artigo;
  document.getElementById('leituraNota').textContent = `⭐ ${Number(jogo.nota).toFixed(1)}`;

  const tagCat = document.getElementById('leituraCategoria');
  tagCat.textContent = jogo.categoria;
  tagCat.className = `tag tag-${jogo.categoria}`;

  const tagFamoso = document.getElementById('leituraFamoso');
  tagFamoso.style.display = jogo.famoso ? 'inline-block' : 'none';

  modalLeitura.classList.add('aberto');
};

document.getElementById('formNovoJogo').addEventListener('submit', async (e) => {
  e.preventDefault();

  const novoJogo = {
    titulo: document.getElementById('titulo').value,
    categoria: document.getElementById('categoria').value,
    nota: document.getElementById('nota').value,
    plataforma: document.getElementById('plataforma').value,
    imagem: document.getElementById('imagem').value,
    famoso: document.getElementById('famoso').checked,
    resumo: document.getElementById('resumo').value,
    artigo: document.getElementById('artigo').value
  };

  const resposta = await fetch('/api/jogos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(novoJogo)
  });

  if (resposta.ok) {
    e.target.reset();
    modalCadastro.classList.remove('aberto');
    carregarJogos();
  }
});

window.excluirJogo = async function (id) {
  if (!confirm('Deseja remover este jogo da plataforma?')) return;

  const resposta = await fetch(`/api/jogos/${id}`, { method: 'DELETE' });
  if (resposta.ok) {
    carregarJogos();
  }
};

document.getElementById('btnAbrirCadastro').addEventListener('click', () => {
  modalCadastro.classList.add('aberto');
});

document.getElementById('fecharCadastro').addEventListener('click', () => {
  modalCadastro.classList.remove('aberto');
});

document.getElementById('fecharLeitura').addEventListener('click', () => {
  modalLeitura.classList.remove('aberto');
});

const usuarioSalvo = localStorage.getItem('nexus_usuario');
if (usuarioSalvo) {
  entrarNaPlataforma(JSON.parse(usuarioSalvo));
}