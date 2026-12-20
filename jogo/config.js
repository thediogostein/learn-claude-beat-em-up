// =====================================================================
//  CONFIGURAÇÃO DO JOGO — mexa à vontade!
//  Mude um número, salve o arquivo (⌘ + S) e recarregue o jogo (⌘ + R).
//  Se quebrar, é só voltar o número para o valor anterior.
// =====================================================================

const CONFIG = {
  // ---------- JOGADOR ----------
  vidaDoJogador: 100,
  velocidadeDoJogador: 230,          // pixels por segundo, andando para os lados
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
};
