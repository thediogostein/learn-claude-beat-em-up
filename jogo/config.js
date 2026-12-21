// =====================================================================
//  CONFIGURAÇÃO DO JOGO — mexa à vontade!
//  Mude um número, salve o arquivo (⌘ + S) e recarregue o jogo (⌘ + R).
//  Se quebrar, é só voltar o número para o valor anterior.
// =====================================================================

const CONFIG = {
  // ---------- JOGADOR ----------
  vidaDoJogador: 100,
  velocidadeDoJogador: 276,          // pixels por segundo, andando para os lados
  velocidadeDeProfundidade: 150,     // pixels por segundo, andando para cima/baixo (fundo/frente)
  forcaDoPulo: 560,                  // quanto maior, mais alto o pulo
  gravidade: 1600,                   // quanto maior, mais rápido cai
  tempoDeDanoDoJogador: 0.3,         // segundos travado depois de levar um golpe
  invencibilidadeAposDano: 0.8,      // segundos sem poder levar outro golpe

  // ---------- SOCO / COMBO ----------
  danoDoSoco: [8, 8, 16],            // dano do 1º, 2º e 3º golpe do combo
  duracaoDoSoco: 0.22,               // segundos que cada soco dura
  janelaDoCombo: 0.3,                // tempo para apertar o próximo soco e continuar o combo
  alcanceDoSoco: 62,                 // distância (pixels) que o soco alcança
  toleranciaDeProfundidade: 22,      // diferença de "faixa" (altura na rua) que ainda acerta
  empurraoDoGolpeFinal: 420,         // força com que o 3º golpe arremessa o inimigo

  // ---------- INIMIGOS ----------
  vidaDoInimigo: 32,
  velocidadeDoInimigo: 95,
  danoDoInimigo: 8,
  distanciaDeAtaqueDoInimigo: 48,    // a que distância do jogador o inimigo para e ataca
  preparoDoAtaqueDoInimigo: 0.4,     // segundos "puxando o braço" antes de bater (dá tempo de reagir)
  intervaloEntreAtaques: 1.3,        // segundos entre um ataque e outro (mais um pouco de sorte)
  tempoDeAtordoamento: 0.35,         // segundos que o inimigo fica tonto depois de levar soco
  tempoCaido: 1.3,                   // segundos no chão depois de ser derrubado

  // ---------- FASE ----------
  comprimentoDaFase: 3600,           // largura total da fase em pixels
  // Cada onda: quando o jogador chega na "posicao", a tela trava
  // e aparecem "inimigos". Só destrava quando todos forem derrotados.
  ondas: [
    { posicao: 500,  inimigos: 2 },
    { posicao: 1300, inimigos: 3 },
    { posicao: 2100, inimigos: 4 },
    { posicao: 2800, inimigos: 5 },
  ],

  // ---------- CENÁRIO ----------
  // Qual fundo o jogo usa: 'montanhas' ou 'cidade'.
  // Durante o jogo, a tecla C troca de um para o outro (só para comparar).
  cenarioAtual: 'montanhas',

  // Cores em código "hex" (#RRGGBB). Para escolher uma cor e ver o código,
  // pesquise "color picker" no Google. Troque, salve e recarregue o jogo.
  coresDasMontanhas: {
    ceuTopo: '#3f74b8',          // céu lá em cima
    ceuBase: '#cfe7ef',          // céu perto do horizonte
    sol: '#fff4c9',
    nuvens: '#ffffff',
    montanhasLonge: '#93a8c9',   // montanhas do fundo (azuladas pela distância)
    neve: '#f2f6fb',             // pico nevado das montanhas do fundo
    montanhasMeio: '#5e7f8f',
    morrosPerto: '#4b7a4f',      // morros verdes mais perto
    pinheiros: '#2d5537',
    faixaDeTras: '#7a9a4c',      // grama entre o fundo e a estrada
    bordaDaRua: '#56702f',       // risco escuro na beira da estrada
    rua: '#3a2350',              // chão onde os personagens andam (roxo escuro)
    faixasDaRua: '#e6dfb0',      // listras pintadas no meio da rua
  },
  coresDaCidade: {
    ceuTopo: '#2b1d4a',          // céu de fim de tarde, lá em cima
    ceuBase: '#f2865e',          // céu perto do horizonte
    predioA: '#3b2f5c',          // os prédios alternam entre estas duas cores
    predioB: '#33284f',
    janelas: '#ffd56b',
    faixaDeTras: '#8a7f8e',      // calçada
    bordaDaRua: '#6d6371',       // meio-fio
    rua: '#3a2350',              // chão onde os personagens andam (roxo escuro)
    faixasDaRua: '#d9d2a6',
  },
};
