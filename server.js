import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

const publicDir = path.join(__dirname, 'public');
const imgDir = path.join(publicDir, 'img');

app.use(express.json());
app.use(express.static(publicDir));

// Descobre automaticamente o ficheiro real em public/img/ (ignora maiúsculas/minúsculas e extensão)
function resolverImagem(baseName) {
  if (!fs.existsSync(imgDir)) return `/img/${baseName}.jpg`;
  const arquivos = fs.readdirSync(imgDir);
  const alvo = baseName.toLowerCase();

  const match = arquivos.find((nome) => {
    const semExt = path.parse(nome).name.toLowerCase();
    return semExt === alvo;
  });

  return match ? `/img/${encodeURIComponent(match)}` : `/img/${encodeURIComponent(`${baseName}.jpg`)}`;
}

// Usuários em memória (conta de teste já cadastrada)
let usuarios = [
  { id: 1, nome: 'Gamer Admin', email: 'admin@nexus.com', senha: '1234' }
];

const catalogoBase = [
  {
    id: 1,
    titulo: 'Minecraft',
    arquivoImg: 'minecraft',
    categoria: 'Aventura',
    famoso: true,
    nota: 9.8,
    plataforma: 'PC, Console, Mobile',
    resumo: 'Explore mundos infinitos, construa tudo o que imaginar e sobreviva à noite.',
    artigo: 'O jogo mais vendido da história moderna permite criar desde abrigos simples até castelos gigantescos em um mundo gerado proceduralmente. Seja no modo Criativo ou Sobrevivência, Minecraft oferece liberdade absoluta para explorar cavernas, dimensões e jogar com amigos.'
  },
  {
    id: 2,
    titulo: 'Grand Theft Auto V',
    arquivoImg: 'grand theft auto V',
    categoria: 'Ação',
    famoso: true,
    nota: 9.7,
    plataforma: 'PC, PS5, PS4, Xbox Series X/S, Xbox One',
    resumo: 'Assaltos cinematográficos, perseguições intensas e liberdade total em Los Santos.',
    artigo: 'Acompanhe as histórias interligadas de Michael, Franklin e Trevor em uma metrópole vibrante cheia de missões de ação, corridas e eventos aleatórios, além do gigantesco universo multiplayer de GTA Online.'
  },
  {
    id: 3,
    titulo: 'Red Dead Redemption 2',
    arquivoImg: 'red dead redemption 2',
    categoria: 'Aventura',
    famoso: true,
    nota: 9.9,
    plataforma: 'PC, PS4, PS5, Xbox One, Xbox Series X/S',
    resumo: 'Uma jornada épica e emocionante pelo coração do Velho Oeste americano.',
    artigo: 'Na pele de Arthur Morgan, fora-da-lei da gangue Van der Linde, você explora um mundo aberto extremamente detalhado e vivo, repleto de caçadas, duelos, escolhas morais e uma das narrativas mais marcantes dos videogames.'
  },
  {
    id: 4,
    titulo: 'GTA VI (GTA 6)',
    arquivoImg: 'gta VI',
    categoria: 'Ação',
    famoso: true,
    nota: 9.9,
    plataforma: 'PS5, Xbox Series X/S',
    resumo: 'O retorno a Vice City na maior e mais aguardada experiência de mundo aberto da Rockstar.',
    artigo: 'Ambientado no estado de Leonida e nas ruas neon de Vice City, GTA VI acompanha Lucia e Jason em uma história repleta de adrenalina, crimes ousados, perseguições e um mapa mais dinâmico e vivo do que nunca.'
  },
  {
    id: 5,
    titulo: 'Poppy Playtime',
    arquivoImg: 'poppy playtime',
    categoria: 'Terror',
    famoso: true,
    nota: 8.9,
    plataforma: 'PC, PS5, PS4, Xbox, Switch, Mobile',
    resumo: 'Sobreviva aos brinquedos vingativos escondidos na fábrica abandonada da Playtime Co.',
    artigo: 'Usando o GrabPack para resolver enigmas elétricos e alcançar áreas inacessíveis, você precisa escapar de criaturas icônicas e assustadoras como Huggy Wuggy e Mommy Long Legs enquanto descobre os segredos sombrios da fábrica.'
  },
  {
    id: 6,
    titulo: 'Counter-Strike',
    arquivoImg: 'counter-strike',
    categoria: 'Ação',
    famoso: true,
    nota: 9.5,
    plataforma: 'PC',
    resumo: 'O clássico rei dos jogos de tiro tático competitivo em equipes.',
    artigo: 'Referência absoluta nos eSports, Counter-Strike exige precisão milimétrica, estratégia de equipe, controle de economia e domínio de mapas clássicos para plantar ou desarmar a bomba sob pressão extrema.'
  },
  {
    id: 7,
    titulo: 'PUBG: Battlegrounds',
    arquivoImg: 'pubg battlegrounds',
    categoria: 'Ação',
    famoso: true,
    nota: 9.0,
    plataforma: 'PC, PS5, PS4, Xbox, Mobile',
    resumo: 'Pouse na ilha, colete equipamentos e lute para ser o último sobrevivente entre 100 jogadores.',
    artigo: 'O jogo que popularizou o gênero Battle Royale coloca você em mapas gigantescos onde a zona segura diminui constantemente, exigindo posicionamento tático, mira afiada e decisões rápidas.'
  },
  {
    id: 8,
    titulo: 'Free Fire',
    arquivoImg: 'free fire',
    categoria: 'Ação',
    famoso: true,
    nota: 8.8,
    plataforma: 'Mobile (Android, iOS)',
    resumo: 'Partidas rápidas de 10 minutos, personagens com habilidades únicas e ação frenética.',
    artigo: 'Um fenômeno mundial nos celulares, Free Fire combina tiroteios intensos de Battle Royale com sistema de habilidades especiais, pets e modos competitivos como Contra Squad.'
  },
  {
    id: 9,
    titulo: 'Roblox',
    arquivoImg: 'roblox',
    categoria: 'Aventura',
    famoso: true,
    nota: 9.1,
    plataforma: 'PC, Mobile, PS5, PS4, Xbox',
    resumo: 'Milhões de mundos, aventuras e experiências criadas pela própria comunidade.',
    artigo: 'Mais do que um único jogo, Roblox é um universo infinito onde você pode explorar aventuras de parkour, RPGs, simuladores, jogos de terror e criar suas próprias experiências para jogar com amigos.'
  },
  {
    id: 10,
    titulo: 'Terraria',
    arquivoImg: 'terraria',
    categoria: 'Aventura',
    famoso: true,
    nota: 9.4,
    plataforma: 'PC, Console, Mobile, Switch',
    resumo: 'Cave, lute, explore e construa em uma aventura 2D repleta de chefes e segredos.',
    artigo: 'Com progressão viciante, centenas de armas, biomas subterrâneos e chefes desafiadores, Terraria mistura exploração sandbox com combates intensos e construção criativa.'
  },
  {
    id: 11,
    titulo: 'Mario Kart 8 Deluxe',
    arquivoImg: 'Mario Kart 8 Deluxe',
    categoria: 'Aventura',
    famoso: true,
    nota: 9.6,
    plataforma: 'Nintendo Switch',
    resumo: 'Corridas eletrizantes no Reino do Cogumelo com pistas antigravidade e itens caóticos.',
    artigo: 'Com dezenas de personagens da Nintendo, pistas criativas e multiplayer local ou online super divertido, Mario Kart 8 Deluxe é garantia de disputa acirrada até a linha de chegada.'
  },
  {
    id: 12,
    titulo: 'Wii Sports',
    arquivoImg: 'wii sports',
    categoria: 'Aventura',
    famoso: true,
    nota: 9.2,
    plataforma: 'Nintendo Wii',
    resumo: 'O clássico revolucionário que trouxe tênis, boliche, boxe, golfe e beisebol para a sala de estar.',
    artigo: 'Um dos jogos mais icônicos e vendidos de todos os tempos, Wii Sports marcou gerações com controles intuitivos por movimento que reuniam amigos e famílias inteiras diante da TV.'
  },
  {
    id: 13,
    titulo: 'God of War Ragnarök',
    arquivoImg: 'god of war ragnarok',
    categoria: 'Ação',
    famoso: true,
    nota: 9.8,
    plataforma: 'PS5, PS4, PC',
    resumo: 'Kratos e Atreus enfrentam os deuses nórdicos em combates brutais e cinematográficos.',
    artigo: 'God of War Ragnarök eleva o combate corpo a corpo a outro nível. Com o Machado Leviatã, as Lâminas do Caos e novas habilidades, o jogador enfrenta chefes épicos nos Nove Reinos.'
  },
  {
    id: 14,
    titulo: 'Resident Evil 4 Remake',
    arquivoImg: 'resident evil 4 remake',
    categoria: 'Terror',
    famoso: true,
    nota: 9.6,
    plataforma: 'PC, PS5, Xbox Series X/S',
    resumo: 'Sobrevivência intensa, atmosfera sombria e tensão constante em um vilarejo isolado.',
    artigo: 'A reimaginação do clássico de survival horror traz gráficos sombrios, gerenciamento estratégico de recursos e inimigos muito mais agressivos.'
  },
  {
    id: 15,
    titulo: 'Tetris',
    arquivoImg: 'tetris',
    categoria: 'Aventura',
    famoso: true,
    nota: 9.7,
    plataforma: 'Multiplataforma',
    resumo: 'O lendário quebra-cabeça de blocos que se tornou o jogo mais vendido de todos os tempos.',
    artigo: 'Simples de aprender e impossível de largar, Tetris atravessou décadas conquistando jogadores de todas as idades. Encaixe os tetraminós, limpe linhas e mantenha a calma enquanto a velocidade aumenta.'
  },
  {
    id: 16,
    titulo: 'Super Mario Bros.',
    arquivoImg: 'Super Mario',
    categoria: 'Aventura',
    famoso: true,
    nota: 9.8,
    plataforma: 'NES, Nintendo Switch',
    resumo: 'A aventura clássica de plataforma que definiu gerações e apresentou o Reino do Cogumelo.',
    artigo: 'Controle Mario e Luigi através de fases icônicas cheias de canos, blocos de interrogação, cogumelos e inimigos clássicos para resgatar a Princesa Peach das garras de Bowser.'
  },
  {
    id: 17,
    titulo: 'Fortnite',
    arquivoImg: 'fortnite',
    categoria: 'Ação',
    famoso: true,
    nota: 9.4,
    plataforma: 'PC, PS5, PS4, Xbox, Switch, Mobile',
    resumo: 'Battle Royale frenético com eventos ao vivo, colaborações épicas e construção.',
    artigo: 'Muito além de um jogo de tiro e sobrevivência, Fortnite se tornou um fenômeno cultural com temporadas constantes, modos criativos variados, shows virtuais e partidas intensas para jogar em esquadrão.'
  },
  {
    id: 18,
    titulo: 'League of Legends',
    arquivoImg: 'league of legends',
    categoria: 'Ação',
    famoso: true,
    nota: 9.3,
    plataforma: 'PC',
    resumo: 'Batalhas estratégicas 5v5 em equipe com mais de 160 campeões para dominar.',
    artigo: 'O maior MOBA do mundo coloca duas equipes frente a frente em Summoner\'s Rift. Escolha sua rota, evolua seu campeão, coordene jogadas e destrua o Nexus inimigo em partidas cheias de adrenalina e competitividade.'
  },
  {
    id: 19,
    titulo: 'Candy Crush Saga',
    arquivoImg: 'candy crush saga',
    categoria: 'Aventura',
    famoso: true,
    nota: 8.7,
    plataforma: 'Mobile (Android, iOS), PC',
    resumo: 'Combine doces coloridos e supere milhares de fases desafiadoras onde estiver.',
    artigo: 'Um dos maiores sucessos da história dos jogos mobile, Candy Crush Saga combina mecânica intuitiva de combinar três peças com boosters estratégicos e fases cada vez mais desafiadoras.'
  },
  {
    id: 20,
    titulo: 'Counter-Strike 2',
    arquivoImg: 'counter-strike 2',
    categoria: 'Ação',
    famoso: true,
    nota: 9.6,
    plataforma: 'PC',
    resumo: 'A nova era do shooter tático competitivo da Valve com motor gráfico Source 2.',
    artigo: 'Com mapas totalmente atualizados, granadas de fumaça volumétricas dinâmicas e física aprimorada, Counter-Strike 2 mantém a essência competitiva que consagrou a franquia no topo dos jogos mais jogados do mundo.'
  },
  {
    id: 21,
    titulo: 'The Witcher 3: Wild Hunt',
    arquivoImg: 'the witcher 3 wild hunt',
    categoria: 'Aventura',
    famoso: true,
    nota: 9.9,
    plataforma: 'PC, PS5, PS4, Xbox Series X/S, Switch',
    resumo: 'Cace monstros e tome decisões marcantes na pele do bruxo Geralt de Rívia.',
    artigo: 'Considerado um dos maiores RPGs de ação e aventura já feitos, The Witcher 3 oferece um mundo aberto gigantesco, missões secundárias dignas de cinema e combates estratégicos com espadas, sinais mágicos e poções.'
  },
  {
    id: 22,
    titulo: 'Pac-Man',
    arquivoImg: 'pac-man',
    categoria: 'Aventura',
    famoso: true,
    nota: 9.4,
    plataforma: 'Arcade, Multiplataforma',
    resumo: 'O ícone eterno dos fliperamas em uma corrida frenética pelo labirinto contra os fantasmas.',
    artigo: 'Lançado em 1980, Pac-Man se tornou um símbolo universal dos videogames. Devore todas as pastilhas do labirinto enquanto foge de Blinky, Pinky, Inky e Clyde — ou vire o jogo usando uma Pastilha de Poder.'
  },
  {
    id: 23,
    titulo: 'Genshin Impact',
    arquivoImg: 'genshin impact',
    categoria: 'Aventura',
    famoso: true,
    nota: 9.3,
    plataforma: 'PC, PS5, PS4, Xbox, Mobile',
    resumo: 'Explore o mundo mágico de Teyvat em um RPG de ação cheio de elementos e mistérios.',
    artigo: 'Com visual estilo anime deslumbrante e trilha sonora marcante, Genshin Impact convida você a alternar entre personagens com poderes elementais, escalar montanhas, desvendar masmorras e enfrentar chefes épicos.'
  }
];

let jogos = catalogoBase.map(({ arquivoImg, ...jogo }) => ({
  ...jogo,
  imagem: resolverImagem(arquivoImg)
}));

// ===== ROTAS DE AUTENTICAÇÃO =====

app.post('/api/cadastro', (req, res) => {
  const { nome, email, senha } = req.body;

  if (!nome || !email || !senha) {
    return res.status(400).json({ erro: 'Preencha nome, e-mail e senha.' });
  }

  const emailExiste = usuarios.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (emailExiste) {
    return res.status(409).json({ erro: 'Este e-mail já está cadastrado.' });
  }

  const novoUsuario = {
    id: Date.now(),
    nome,
    email: email.toLowerCase(),
    senha
  };

  usuarios.push(novoUsuario);
  res.status(201).json({ id: novoUsuario.id, nome: novoUsuario.nome, email: novoUsuario.email });
});

app.post('/api/login', (req, res) => {
  const { email, senha } = req.body;

  if (!email || !senha) {
    return res.status(400).json({ erro: 'Informe e-mail e senha.' });
  }

  const usuario = usuarios.find(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.senha === senha
  );

  if (!usuario) {
    return res.status(401).json({ erro: 'E-mail ou senha incorretos.' });
  }

  res.json({ id: usuario.id, nome: usuario.nome, email: usuario.email });
});

// ===== ROTAS DE JOGOS =====

app.get('/api/jogos', (req, res) => {
  res.json(jogos);
});

app.post('/api/jogos', (req, res) => {
  const { titulo, categoria, famoso, nota, plataforma, imagem, resumo, artigo } = req.body;

  if (!titulo || !categoria || !resumo) {
    return res.status(400).json({ erro: 'Título, categoria e resumo são obrigatórios.' });
  }

  const novoJogo = {
    id: Date.now(),
    titulo,
    categoria,
    famoso: Boolean(famoso),
    nota: parseFloat(nota) || 8.5,
    plataforma: plataforma || 'Multiplataforma',
    imagem: imagem || resolverImagem('minecraft'),
    resumo,
    artigo: artigo || resumo
  };

  jogos.unshift(novoJogo);
  res.status(201).json(novoJogo);
});

app.put('/api/jogos/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = jogos.findIndex((j) => j.id === id);

  if (index === -1) {
    return res.status(404).json({ erro: 'Jogo não encontrado.' });
  }

  jogos[index] = { ...jogos[index], ...req.body, id };
  res.json(jogos[index]);
});

app.delete('/api/jogos/:id', (req, res) => {
  const id = Number(req.params.id);
  const tamanhoInicial = jogos.length;
  jogos = jogos.filter((j) => j.id !== id);

  if (jogos.length === tamanhoInicial) {
    return res.status(404).json({ erro: 'Jogo não encontrado.' });
  }

  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});