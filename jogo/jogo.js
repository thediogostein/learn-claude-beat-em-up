// =====================================================================
//  RUA BRAVA — protótipo de beat 'em up
//  Os números ajustáveis ficam em config.js. Aqui fica a lógica.
//
//  Como um jogo funciona: ~60 vezes por segundo o "loop do jogo"
//    1) lê o teclado  2) atualiza tudo (posições, golpes)  3) desenha a tela
// =====================================================================

const C = CONFIG;
const tela = document.getElementById('tela');
const ctx = tela.getContext('2d');

const LARGURA = 960;
const ALTURA = 540;
const CHAO_TOPO = 335;   // linha mais "ao fundo" onde dá para andar
const CHAO_BASE = 515;   // linha mais "à frente" onde dá para andar

// ---------------------------------------------------------------------
//  TECLADO
// ---------------------------------------------------------------------
const teclas = {};      // teclas seguradas agora
const apertadas = {};   // teclas apertadas neste quadro (só no instante do clique)

addEventListener('keydown', (e) => {
  if (!teclas[e.code]) apertadas[e.code] = true;
  teclas[e.code] = true;
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
});
addEventListener('keyup', (e) => { teclas[e.code] = false; });
addEventListener('blur', () => { for (const k in teclas) teclas[k] = false; });

const segurando = (...codigos) => codigos.some((c) => teclas[c]);
const apertou = (...codigos) => codigos.some((c) => apertadas[c]);

// ---------------------------------------------------------------------
//  ESTADO DO JOGO
// ---------------------------------------------------------------------
let jogador, inimigos, cameraX, proximaOnda, ondaAtiva, tempoDoAvisoVai, situacao, tempoTotal, tempoDaSituacao;
let cenario = C.cenarioAtual;  // 'montanhas' ou 'cidade' (a tecla C troca)
let tempoDoAvisoDeCenario = 0; // mostra o nome do cenário por um tempinho depois de trocar

function criarLutador(x, y, vida) {
  return {
    x, y,            // x = posição na rua; y = profundidade (fundo/frente)
    z: 0,            // altura do pulo (0 = no chão)
    vx: 0, vz: 0,    // velocidades
    olhando: 1,      // 1 = direita, -1 = esquerda
    estado: 'livre', // livre, socando, atacando, dano, caido, morto
    tempoNoEstado: 0,
    vida, vidaMax: vida,
    andando: false,
  };
}

function reiniciar() {
  jogador = criarLutador(200, 430, C.vidaDoJogador);
  jogador.indiceDoCombo = -1;
  jogador.tempoDesdeUltimoSoco = 99;
  jogador.invencivel = 0;
  jogador.atingidos = new Set();
  inimigos = [];
  cameraX = 0;
  proximaOnda = 0;
  ondaAtiva = false;
  tempoDoAvisoVai = 0;
  situacao = 'jogando'; // jogando, derrota, vitoria
  tempoDaSituacao = 0;
  tempoTotal = 0;
}

function mudarEstado(lutador, estado) {
  lutador.estado = estado;
  lutador.tempoNoEstado = 0;
}

const limitar = (v, min, max) => Math.max(min, Math.min(max, v));

// ---------------------------------------------------------------------
//  FÍSICA (vale para todos os lutadores)
// ---------------------------------------------------------------------
function aplicarFisica(f, dt, comAtrito) {
  f.x += f.vx * dt;
  if (f.z > 0 || f.vz !== 0) {
    f.vz -= C.gravidade * dt;
    f.z += f.vz * dt;
    if (f.z <= 0) { f.z = 0; f.vz = 0; }
  }
  if (comAtrito && f.z === 0) f.vx -= f.vx * Math.min(1, 8 * dt);
  f.y = limitar(f.y, CHAO_TOPO, CHAO_BASE);
}

// ---------------------------------------------------------------------
//  JOGADOR
// ---------------------------------------------------------------------
function iniciarSoco(indice) {
  mudarEstado(jogador, 'socando');
  jogador.indiceDoCombo = indice;
  jogador.atingidos = new Set();
  jogador.socoNaFila = false;
  jogador.vx = 0;
}

function atualizarJogador(dt) {
  const j = jogador;
  j.tempoNoEstado += dt;
  j.tempoDesdeUltimoSoco += dt;
  j.invencivel = Math.max(0, j.invencivel - dt);

  if (j.estado === 'morto') { aplicarFisica(j, dt, true); return; }

  if (j.estado === 'dano' && j.tempoNoEstado >= C.tempoDeDanoDoJogador) mudarEstado(j, 'livre');

  if (j.estado === 'socando') {
    const progresso = j.tempoNoEstado / C.duracaoDoSoco;
    if (progresso >= 0.25 && progresso <= 0.7) verificarAcertoDoSoco();
    if (apertou('KeyJ')) j.socoNaFila = true; // guarda o próximo soco do combo
    if (j.tempoNoEstado >= C.duracaoDoSoco) {
      const indice = j.indiceDoCombo;
      mudarEstado(j, 'livre');
      j.tempoDesdeUltimoSoco = 0;
      if (j.socoNaFila && indice < 2) iniciarSoco(indice + 1);
      else if (indice === 2) j.indiceDoCombo = -1; // combo completo: recomeça
    }
  }

  if (j.estado === 'livre') {
    let mx = 0, my = 0;
    if (segurando('ArrowLeft', 'KeyA')) mx -= 1;
    if (segurando('ArrowRight', 'KeyD')) mx += 1;
    if (segurando('ArrowUp', 'KeyW')) my -= 1;
    if (segurando('ArrowDown', 'KeyS')) my += 1;
    j.vx = mx * C.velocidadeDoJogador;
    j.y += my * C.velocidadeDeProfundidade * dt;
    if (mx !== 0) j.olhando = mx;
    j.andando = (mx !== 0 || my !== 0) && j.z === 0;

    if (apertou('KeyK') && j.z === 0) j.vz = C.forcaDoPulo;

    if (apertou('KeyJ') && j.z === 0) {
      const continuaCombo = j.tempoDesdeUltimoSoco < C.janelaDoCombo && j.indiceDoCombo < 2;
      iniciarSoco(continuaCombo ? j.indiceDoCombo + 1 : 0);
    }
  } else {
    j.andando = false;
  }

  aplicarFisica(j, dt, j.estado !== 'livre');

  // não deixa sair da tela nem da fase
  j.x = limitar(j.x, Math.max(30, cameraX + 30), Math.min(C.comprimentoDaFase - 30, cameraX + LARGURA - 30));
}

function verificarAcertoDoSoco() {
  const j = jogador;
  for (const ini of inimigos) {
    if (j.atingidos.has(ini) || ini.estado === 'caido' || ini.estado === 'morto') continue;
    const frente = (ini.x - j.x) * j.olhando;     // distância "na frente" do jogador
    const profundidade = Math.abs(ini.y - j.y);    // diferença de faixa na rua
    if (frente > -10 && frente < C.alcanceDoSoco && profundidade < C.toleranciaDeProfundidade && ini.z < 30) {
      j.atingidos.add(ini);
      const golpeFinal = j.indiceDoCombo === 2;
      atingirInimigo(ini, C.danoDoSoco[j.indiceDoCombo], golpeFinal, j.olhando);
    }
  }
}

function atingirJogador(dano, direcao) {
  const j = jogador;
  if (j.invencivel > 0 || j.estado === 'morto') return;
  j.vida = Math.max(0, j.vida - dano);
  j.olhando = -direcao;
  j.invencivel = C.invencibilidadeAposDano;
  if (j.vida <= 0) {
    mudarEstado(j, 'morto');
    j.vx = direcao * 220;
    j.vz = 320;
  } else {
    mudarEstado(j, 'dano');
    j.vx = direcao * 160;
  }
}

// ---------------------------------------------------------------------
//  INIMIGOS
// ---------------------------------------------------------------------
function criarInimigo(x, y) {
  const ini = criarLutador(x, y, C.vidaDoInimigo);
  ini.recarga = 0.5 + Math.random();
  ini.acertou = false;
  ini.fase = Math.random() * 10; // só para as pernas não andarem todas iguais
  return ini;
}

function atingirInimigo(ini, dano, golpeFinal, direcao) {
  ini.vida -= dano;
  ini.olhando = -direcao;
  if (ini.vida <= 0 || golpeFinal) {
    mudarEstado(ini, ini.vida <= 0 ? 'morto' : 'caido');
    ini.vx = direcao * C.empurraoDoGolpeFinal;
    ini.vz = 330;
  } else {
    mudarEstado(ini, 'dano');
    ini.vx = direcao * 110;
  }
}

function atualizarInimigo(ini, dt) {
  ini.tempoNoEstado += dt;
  ini.recarga -= dt;
  const j = jogador;

  switch (ini.estado) {
    case 'livre': {
      ini.olhando = j.x < ini.x ? -1 : 1;
      if (j.estado === 'morto') { ini.vx = 0; ini.andando = false; break; }

      // vai para o lado do jogador em que já está, na mesma faixa
      const lado = ini.x < j.x ? -1 : 1;
      const alvoX = j.x + lado * C.distanciaDeAtaqueDoInimigo;
      const dx = alvoX - ini.x;
      const dy = j.y - ini.y;
      const distancia = Math.hypot(dx, dy);
      if (distancia > 6) {
        ini.vx = (dx / distancia) * C.velocidadeDoInimigo;
        ini.y += (dy / distancia) * C.velocidadeDoInimigo * 0.7 * dt;
        ini.andando = true;
      } else {
        ini.vx = 0;
        ini.andando = false;
      }

      const emAlcance = Math.abs(j.x - ini.x) < C.distanciaDeAtaqueDoInimigo + 12 &&
                        Math.abs(j.y - ini.y) < C.toleranciaDeProfundidade;
      if (emAlcance && ini.recarga <= 0 && j.z < 20) {
        mudarEstado(ini, 'atacando');
        ini.vx = 0;
        ini.andando = false;
        ini.acertou = false;
      }
      break;
    }
    case 'atacando': {
      if (!ini.acertou && ini.tempoNoEstado >= C.preparoDoAtaqueDoInimigo) {
        ini.acertou = true;
        const frente = (j.x - ini.x) * ini.olhando;
        if (frente > -10 && frente < C.alcanceDoSoco && Math.abs(j.y - ini.y) < C.toleranciaDeProfundidade && j.z < 30) {
          atingirJogador(C.danoDoInimigo, ini.olhando);
        }
      }
      if (ini.tempoNoEstado >= C.preparoDoAtaqueDoInimigo + 0.25) {
        mudarEstado(ini, 'livre');
        ini.recarga = C.intervaloEntreAtaques + Math.random() * 0.8;
      }
      break;
    }
    case 'dano':
      if (ini.tempoNoEstado >= C.tempoDeAtordoamento) {
        mudarEstado(ini, 'livre');
        ini.recarga = Math.max(ini.recarga, 0.4);
      }
      break;
    case 'caido':
      if (ini.z === 0 && ini.tempoNoEstado >= C.tempoCaido) {
        mudarEstado(ini, 'livre');
        ini.recarga = 0.6;
      }
      break;
    case 'morto':
      if (ini.tempoNoEstado > 1.4) ini.remover = true;
      break;
  }

  aplicarFisica(ini, dt, ini.estado !== 'livre');
  ini.x = limitar(ini.x, cameraX - 60, cameraX + LARGURA + 60);
}

// inimigos não ficam um em cima do outro
function separarInimigos() {
  for (let a = 0; a < inimigos.length; a++) {
    for (let b = a + 1; b < inimigos.length; b++) {
      const i1 = inimigos[a], i2 = inimigos[b];
      if (i1.estado === 'morto' || i2.estado === 'morto') continue;
      const dx = i2.x - i1.x, dy = i2.y - i1.y;
      if (Math.abs(dx) < 34 && Math.abs(dy) < 14) {
        const empurra = (dx >= 0 ? 1 : -1) * 1.2;
        i1.x -= empurra;
        i2.x += empurra;
      }
    }
  }
}

// ---------------------------------------------------------------------
//  FASE: câmera, ondas e fim
// ---------------------------------------------------------------------
function atualizarFase(dt) {
  // a câmera só anda para a frente (como nos beat 'em ups clássicos)
  if (!ondaAtiva) {
    const alvo = Math.min(jogador.x - LARGURA * 0.4, C.comprimentoDaFase - LARGURA);
    cameraX = Math.max(cameraX, alvo);
  }

  // chegou numa onda nova? trava a tela e chama os inimigos
  const onda = C.ondas[proximaOnda];
  if (!ondaAtiva && onda && jogador.x >= onda.posicao) {
    ondaAtiva = true;
    for (let k = 0; k < onda.inimigos; k++) {
      const daDireita = k % 2 === 0;
      const x = daDireita ? cameraX + LARGURA + 40 + k * 25 : cameraX - 40 - k * 25;
      const y = CHAO_TOPO + 15 + Math.random() * (CHAO_BASE - CHAO_TOPO - 30);
      inimigos.push(criarInimigo(x, y));
    }
  }

  // venceu a onda? destrava e mostra "VAI →"
  if (ondaAtiva && inimigos.every((i) => i.estado === 'morto')) {
    ondaAtiva = false;
    proximaOnda++;
    tempoDoAvisoVai = 2.5;
  }
  tempoDoAvisoVai = Math.max(0, tempoDoAvisoVai - dt);

  // fim da fase
  if (!ondaAtiva && proximaOnda >= C.ondas.length && jogador.x >= C.comprimentoDaFase - 150) {
    situacao = 'vitoria';
    tempoDaSituacao = 0;
  }
}

// ---------------------------------------------------------------------
//  ATUALIZAÇÃO GERAL
// ---------------------------------------------------------------------
function atualizar(dt) {
  tempoTotal += dt;
  tempoDaSituacao += dt;

  // tecla C: troca o cenário (só para comparar durante o teste)
  if (apertou('KeyC')) {
    cenario = cenario === 'montanhas' ? 'cidade' : 'montanhas';
    tempoDoAvisoDeCenario = 1.5;
  }
  tempoDoAvisoDeCenario = Math.max(0, tempoDoAvisoDeCenario - dt);

  if (situacao !== 'jogando') {
    if (tempoDaSituacao > 0.8 && apertou('Enter', 'KeyR')) reiniciar();
    // os personagens continuam caindo/voando mesmo depois do fim
    for (const ini of inimigos) aplicarFisica(ini, dt, true);
    aplicarFisica(jogador, dt, true);
    return;
  }

  atualizarJogador(dt);
  for (const ini of inimigos) atualizarInimigo(ini, dt);
  separarInimigos();
  inimigos = inimigos.filter((i) => !i.remover);
  atualizarFase(dt);

  if (jogador.estado === 'morto' && jogador.tempoNoEstado > 1.2 && situacao === 'jogando') {
    situacao = 'derrota';
    tempoDaSituacao = 0;
  }
}

// ---------------------------------------------------------------------
//  DESENHO
// ---------------------------------------------------------------------
function numeroFixo(i) { // "aleatório" que é sempre igual para o mesmo i
  const s = Math.sin(i * 127.1) * 43758.5453;
  return s - Math.floor(s);
}

const HORIZONTE = 300; // onde o fundo encontra o chão

// céu em degradê (vale para os dois cenários)
function desenharCeu(cores) {
  const ceu = ctx.createLinearGradient(0, 0, 0, HORIZONTE);
  ceu.addColorStop(0, cores.ceuTopo);
  ceu.addColorStop(1, cores.ceuBase);
  ctx.fillStyle = ceu;
  ctx.fillRect(0, 0, LARGURA, HORIZONTE);
}

// ----- cenário "cidade": prédios ao entardecer -----
function desenharFundoDaCidade(cores) {
  // prédios ao fundo (andam mais devagar: parallax)
  const desloc = cameraX * 0.4;
  const primeiro = Math.floor(desloc / 150) - 1;
  for (let i = primeiro; i < primeiro + 9; i++) {
    const x = i * 150 - desloc;
    const altura = 110 + Math.floor(numeroFixo(i) * 5) * 30;
    ctx.fillStyle = numeroFixo(i + 50) > 0.5 ? cores.predioA : cores.predioB;
    ctx.fillRect(x, HORIZONTE - altura, 130, altura);
    ctx.fillStyle = cores.janelas;
    for (let jy = HORIZONTE - altura + 15; jy < 285; jy += 28) {
      for (let jx = x + 14; jx < x + 120; jx += 28) {
        if (numeroFixo(jx * 3.1 + jy + i) > 0.45) ctx.fillRect(jx, jy, 12, 14);
      }
    }
  }
}

// ----- cenário "montanhas" -----
// Altura de uma cadeia de montanhas no ponto x (de 0 a 1, 1 = pico).
// "1 - |seno|" faz pontas afiadas; somar ondas de tamanhos diferentes
// dá um contorno "natural" que nunca se repete.
function contornoDaMontanha(x, semente) {
  const pico = (largura, s) => 1 - Math.abs(Math.sin(x * largura + s));
  return pico(0.0045, semente) * 0.6 +
         pico(0.012, semente * 2.3) * 0.28 +
         pico(0.035, semente * 3.7) * 0.12;
}

// Contorno suave (de -1 a 1), para os morros verdes.
function contornoDoMorro(x, semente) {
  return Math.sin(x * 0.004 + semente) * 0.5 +
         Math.sin(x * 0.011 + semente * 2.3) * 0.3 +
         Math.sin(x * 0.029 + semente * 3.7) * 0.2;
}

// Desenha uma camada de montanhas. "parallax" = quanto ela anda com a câmera
// (0 = parada, 1 = junto com a rua). Quanto mais longe, menor o número.
function desenharCamadaDeMontanhas(parallax, alturaBase, variacao, semente, cor, contorno = contornoDaMontanha) {
  const desloc = cameraX * parallax;
  ctx.beginPath();
  ctx.moveTo(0, HORIZONTE);
  for (let x = 0; x <= LARGURA; x += 6) {
    ctx.lineTo(x, HORIZONTE - alturaBase - variacao * contorno(x + desloc, semente));
  }
  ctx.lineTo(LARGURA, HORIZONTE);
  ctx.closePath();
  ctx.fillStyle = cor;
  ctx.fill();
}

function desenharFundoDasMontanhas(cores) {
  // sol (quase parado, está muito longe)
  ctx.fillStyle = cores.sol;
  ctx.beginPath();
  ctx.arc(720 - cameraX * 0.02, 90, 34, 0, Math.PI * 2);
  ctx.fill();

  // nuvens: grupos de bolinhas que passam devagar
  ctx.fillStyle = cores.nuvens;
  ctx.globalAlpha = 0.8;
  const deslocNuvens = cameraX * 0.08;
  for (let i = Math.floor(deslocNuvens / 260) - 1; i < Math.floor(deslocNuvens / 260) + 5; i++) {
    const nx = i * 260 - deslocNuvens + numeroFixo(i) * 80;
    const ny = 40 + numeroFixo(i + 7) * 70;
    for (let b = 0; b < 4; b++) {
      ctx.beginPath();
      ctx.ellipse(nx + b * 22, ny - (b % 2) * 8, 22, 14, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;

  // montanhas do fundo, com neve no topo
  const parallaxLonge = 0.1;
  ctx.save();
  desenharCamadaDeMontanhas(parallaxLonge, 60, 200, 1, cores.montanhasLonge);
  ctx.clip(); // daqui em diante só pinta "dentro" das montanhas
  // a neve cobre tudo acima de uma linha meio irregular
  const deslocNeve = cameraX * parallaxLonge;
  ctx.fillStyle = cores.neve;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  for (let x = 0; x <= LARGURA; x += 12) {
    const mundoX = x + deslocNeve;
    ctx.lineTo(x, 135 + Math.sin(mundoX * 0.05) * 6 + numeroFixo(Math.floor(mundoX / 12)) * 10);
  }
  ctx.lineTo(LARGURA, 0);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // montanhas do meio
  desenharCamadaDeMontanhas(0.22, 30, 120, 4, cores.montanhasMeio);

  // morros verdes perto, com pinheiros no topo
  const parallaxDosMorros = 0.4;
  desenharCamadaDeMontanhas(parallaxDosMorros, 35, 22, 9, cores.morrosPerto, contornoDoMorro);
  ctx.fillStyle = cores.pinheiros;
  const desloc = cameraX * parallaxDosMorros;
  for (let i = Math.floor(desloc / 34) - 1; i < Math.floor(desloc / 34) + 31; i++) {
    if (numeroFixo(i + 300) < 0.35) continue; // pula alguns: falhas no bosque
    const px = i * 34 - desloc;
    const chao = HORIZONTE - 35 - 22 * contornoDoMorro(px + desloc, 9) + 4;
    const altura = 26 + numeroFixo(i + 600) * 22;
    ctx.beginPath();
    ctx.moveTo(px, chao - altura);
    ctx.lineTo(px - 9, chao);
    ctx.lineTo(px + 9, chao);
    ctx.closePath();
    ctx.fill();
  }
}

function desenharCenario() {
  const montanhas = cenario === 'montanhas';
  const cores = montanhas ? C.coresDasMontanhas : C.coresDaCidade;

  desenharCeu(cores);
  if (montanhas) desenharFundoDasMontanhas(cores);
  else desenharFundoDaCidade(cores);

  // faixa entre o fundo e a rua (calçada ou grama) e a rua
  ctx.fillStyle = cores.faixaDeTras;
  ctx.fillRect(0, 290, LARGURA, CHAO_TOPO - 290);
  ctx.fillStyle = cores.bordaDaRua;
  ctx.fillRect(0, CHAO_TOPO - 6, LARGURA, 6);
  ctx.fillStyle = cores.rua;
  ctx.fillRect(0, CHAO_TOPO, LARGURA, ALTURA - CHAO_TOPO);

  // faixas da rua (andam junto com a câmera)
  ctx.fillStyle = cores.faixasDaRua;
  const meio = (CHAO_TOPO + CHAO_BASE) / 2 + 10;
  for (let x = -(cameraX % 120); x < LARGURA; x += 120) ctx.fillRect(x, meio, 60, 5);

  // placa de fim de fase
  const placaX = C.comprimentoDaFase - 120 - cameraX;
  if (placaX < LARGURA + 50) {
    ctx.fillStyle = '#555';
    ctx.fillRect(placaX - 3, 200, 6, CHAO_TOPO - 200);
    ctx.fillStyle = '#2e8b57';
    ctx.fillRect(placaX - 45, 175, 90, 40);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 22px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('FIM', placaX, 203);
  }
}

function desenharLutador(f, cores) {
  const sx = Math.round(f.x - cameraX);
  const sy = Math.round(f.y - f.z);

  // sombra no chão (fica menor quando pula)
  const escalaSombra = 1 - Math.min(f.z / 300, 0.5);
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(sx, f.y, 24 * escalaSombra, 7 * escalaSombra, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  // pisca enquanto está invencível; some aos poucos quando derrotado
  if (f.invencivel > 0 && Math.floor(tempoTotal * 20) % 2 === 0) ctx.globalAlpha = 0.35;
  if (f.estado === 'morto' && f.tempoNoEstado > 0.7) ctx.globalAlpha = Math.max(0, 1 - (f.tempoNoEstado - 0.7) / 0.7);

  ctx.translate(sx, sy);
  ctx.scale(f.olhando, 1); // vira o desenho para o lado em que olha

  if (f.estado === 'caido' || f.estado === 'morto') {
    ctx.rotate(-Math.PI / 2 * Math.min(1, f.tempoNoEstado / 0.3)); // cai de costas
  } else if (f.estado === 'dano') {
    ctx.rotate(-0.25); // inclina para trás
  }

  // pernas
  const passo = f.andando ? Math.sin(tempoTotal * 14 + (f.fase || 0)) * 8 : 0;
  ctx.fillStyle = cores.calca;
  ctx.fillRect(-10 + passo, -40, 9, 40);
  ctx.fillRect(2 - passo, -40, 9, 40);

  // braço de trás
  ctx.fillStyle = cores.pele;
  ctx.fillRect(-14, -70, 8, 26);

  // tronco
  ctx.fillStyle = cores.roupa;
  ctx.fillRect(-13, -76, 26, 38);

  // cabeça
  ctx.fillStyle = cores.pele;
  ctx.beginPath();
  ctx.arc(1, -87, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = cores.detalhe; // faixa / boné
  ctx.fillRect(-10, -95, 22, 5);
  ctx.fillStyle = '#222'; // olho
  ctx.fillRect(5, -89, 3, 3);

  // braço da frente: o que dá os socos
  ctx.fillStyle = cores.pele;
  const braco = calcularBraco(f);
  ctx.fillRect(braco.x, braco.y, braco.comprimento, braco.grossura);
  ctx.fillStyle = cores.luva;
  ctx.fillRect(braco.x + braco.comprimento - 4, braco.y - 2, 11, braco.grossura + 4);

  ctx.restore();
}

function calcularBraco(f) {
  // parado: braço para baixo, punho na cintura
  const parado = { x: -2, y: -66, comprimento: 14, grossura: 8 };
  if (f.estado === 'socando') {
    const p = f.tempoNoEstado / C.duracaoDoSoco;
    const esticado = p > 0.2 && p < 0.75;
    if (!esticado) return parado;
    const altura = [-68, -62, -72][f.indiceDoCombo];
    const grossura = f.indiceDoCombo === 2 ? 12 : 8;
    return { x: 4, y: altura, comprimento: C.alcanceDoSoco - 14, grossura };
  }
  if (f.estado === 'atacando') {
    if (f.tempoNoEstado < C.preparoDoAtaqueDoInimigo) return { x: -22, y: -70, comprimento: 14, grossura: 8 }; // puxando o braço
    return { x: 4, y: -68, comprimento: C.alcanceDoSoco - 14, grossura: 9 };
  }
  return parado;
}

const CORES_JOGADOR = { roupa: '#2f6fdf', calca: '#1d2b4f', pele: '#f1c27d', detalhe: '#e03131', luva: '#e03131' };
const CORES_INIMIGO = { roupa: '#f07f1f', calca: '#3a3a3a', pele: '#c68642', detalhe: '#222', luva: '#7a4a2a' };

function desenharInterface() {
  // barra de vida do jogador
  ctx.fillStyle = 'rgba(0,0,0,0.5)';
  ctx.fillRect(16, 16, 240, 38);
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 16px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('ZÉ', 26, 40);
  ctx.fillStyle = '#511';
  ctx.fillRect(60, 27, 184, 16);
  ctx.fillStyle = jogador.vida > 30 ? '#4cd964' : '#ff3b30';
  ctx.fillRect(60, 27, 184 * (jogador.vida / jogador.vidaMax), 16);

  // dica de controles nos primeiros segundos
  if (tempoTotal < 10 && situacao === 'jogando') {
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.fillRect(LARGURA / 2 - 320, ALTURA - 44, 640, 30);
    ctx.fillStyle = '#fff';
    ctx.font = '16px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Setas/WASD: andar   ·   J: soco (aperte 3x = combo)   ·   K: pulo   ·   C: troca cenário', LARGURA / 2, ALTURA - 23);
  }

  // nome do cenário logo depois de apertar C
  if (tempoDoAvisoDeCenario > 0) {
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.fillRect(LARGURA / 2 - 130, 16, 260, 34);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 18px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Cenário: ' + cenario, LARGURA / 2, 39);
  }

  // "VAI →" piscando
  if (tempoDoAvisoVai > 0 && Math.floor(tempoTotal * 4) % 2 === 0) {
    ctx.fillStyle = '#ffd56b';
    ctx.font = 'bold 44px sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('VAI →', LARGURA - 30, 90);
  }

  // telas de fim
  if (situacao !== 'jogando') {
    ctx.fillStyle = `rgba(0,0,0,${Math.min(0.65, tempoDaSituacao)})`;
    ctx.fillRect(0, 0, LARGURA, ALTURA);
    ctx.textAlign = 'center';
    ctx.fillStyle = situacao === 'vitoria' ? '#ffd56b' : '#ff6b6b';
    ctx.font = 'bold 64px sans-serif';
    ctx.fillText(situacao === 'vitoria' ? 'VOCÊ VENCEU!' : 'FIM DE JOGO', LARGURA / 2, ALTURA / 2 - 10);
    if (tempoDaSituacao > 0.8) {
      ctx.fillStyle = '#fff';
      ctx.font = '22px sans-serif';
      ctx.fillText('Aperte ENTER para jogar de novo', LARGURA / 2, ALTURA / 2 + 40);
    }
  }
}

function desenhar() {
  desenharCenario();
  // quem está mais "à frente" na rua é desenhado por último (por cima)
  const todos = [jogador, ...inimigos].sort((a, b) => a.y - b.y);
  for (const f of todos) desenharLutador(f, f === jogador ? CORES_JOGADOR : CORES_INIMIGO);
  desenharInterface();
}

// ---------------------------------------------------------------------
//  LOOP DO JOGO
// ---------------------------------------------------------------------
let ultimoInstante = performance.now();
function loop(agora) {
  const dt = Math.min(0.05, (agora - ultimoInstante) / 1000); // segundos desde o último quadro
  ultimoInstante = agora;
  atualizar(dt);
  desenhar();
  for (const k in apertadas) delete apertadas[k];
  requestAnimationFrame(loop);
}

reiniciar();
requestAnimationFrame(loop);
