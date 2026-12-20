# Aula 6 — O roteiro do jogo (8 etapas)

Este é o mapa da construção do beat 'em up. Cada etapa vira um **milestone** no GitHub, e cada item da lista vira uma **issue**. Não pule etapas: cada uma deixa o jogo jogável e melhor que antes.

> 🎯 **Princípio:** o jogo deve estar **jogável no fim de cada sessão**. Nada de "fica quebrado por uma semana até terminar".

O protótipo que já está em `jogo/` tem: andar em 2,5D, pular, combo de 3 socos, inimigos que perseguem e batem, vida, ondas de inimigos com trava de tela e tela de fim de jogo. Ele é feio e "seco" de propósito — é daqui que você parte.

---

## Etapa 1 · Documento do jogo
**Objetivo:** decidir o que é o *seu* jogo antes de construir.

Tarefas:
- [ ] Preencher [`docs/documento-do-jogo.md`](../docs/documento-do-jogo.md) (nome, história em 3 frases, herói, inimigos, cenário, tom)
- [ ] Escolher 2 ou 3 jogos de referência e anotar **o que** você gosta em cada um (sensação, ritmo, humor)
- [ ] Definir o tamanho da primeira versão: **1 fase, 1 herói, 3 tipos de inimigo, 1 chefe**

Prompt exemplo:
```text
Me ajude a preencher docs/documento-do-jogo.md. Me faça perguntas,
uma de cada vez, sobre o jogo que eu imagino. No final, escreva o
documento com as minhas respostas, em linguagem simples.
```
**Pronto quando:** você consegue explicar o jogo para um amigo em 30 segundos.

---

## Etapa 2 · Sensação de impacto ("game feel")
**Objetivo:** cada soco tem que dar *gosto* de acertar. É isso que separa um beat 'em up bom de um chato.

Tarefas:
- [ ] Inimigo pisca em vermelho/branco ao levar dano
- [ ] "Hit stop": o jogo congela ~0,05 s no acerto
- [ ] Tela treme de leve no golpe final do combo
- [ ] Faíscas/estrelinhas no ponto do impacto
- [ ] Números de dano saltando (opcional, divertido para testar)
- [ ] Chute na tecla L (mais lento, mais forte, derruba)

Prompt exemplo:
```text
Quero que os socos tenham mais impacto. Faça só a primeira coisa agora:
um "hit stop" — quando um golpe acerta, o jogo inteiro congela por uns
50 milissegundos. O golpe final do combo congela o dobro. Coloque essas
durações no config.js. Depois abra o jogo e teste.
```
**Pronto quando:** alguém que nunca jogou diz "nossa, que soco gostoso".

---

## Etapa 3 · Inimigos de verdade
**Objetivo:** inimigos variados e com comportamento interessante.

Tarefas:
- [ ] Inimigos não atacam todos ao mesmo tempo (no máximo 2 atacando; os outros rondam)
- [ ] Inimigos tentam ficar na mesma faixa (altura) que o jogador antes de atacar
- [ ] Derrubar no chão e levantar (com um instante de invencibilidade)
- [ ] Tipo 2: inimigo rápido e fraco
- [ ] Tipo 3: inimigo grandão, lento, que não é empurrado pelo soco comum
- [ ] Agarrar e arremessar (opcional, avançado)

Prompt exemplo:
```text
Entre no Modo plano. Quero 3 tipos de inimigo: o normal que já existe,
um "rápido" (pouca vida, anda rápido, bate fraco) e um "grandão"
(muita vida, lento, só é empurrado pelo último golpe do combo).
Me proponha como organizar isso no código para ser fácil criar mais
tipos depois. Não altere nada ainda.
```
**Pronto quando:** cada tipo de inimigo exige um jeito diferente de jogar.

---

## Etapa 4 · Uma fase completa
**Objetivo:** do começo ao fim de uma fase, com ritmo.

Tarefas:
- [ ] Cenário com camadas (prédios ao fundo andando mais devagar — "parallax")
- [ ] Ondas planejadas num arquivo fácil de editar (onde aparecem, quantos, quais tipos)
- [ ] Objetos quebráveis (latas, caixas) que soltam comida
- [ ] Comida recupera vida
- [ ] Fim da fase (área do chefe — por enquanto, uma placa "FIM")

Prompt exemplo:
```text
Quero poder desenhar as ondas da fase sem mexer em código. Crie um
arquivo jogo/fase1.js com uma lista simples, tipo:
"na posição 800, aparecem 2 normais e 1 rápido".
Explique como eu edito essa lista sozinho(a).
```
**Pronto quando:** a fase dura de 3 a 5 minutos e tem momentos fáceis e difíceis.

---

## Etapa 5 · Arte e animação
**Objetivo:** trocar os bonecos de formas geométricas por desenhos (sprites).

Tarefas:
- [ ] Decidir o estilo (pixel art é o mais fácil de fazer e o mais tradicional no gênero)
- [ ] Sprites do herói: parado, andando, socos 1-2-3, pulando, levando dano, caído
- [ ] Sprites dos inimigos (pode começar recolorindo o mesmo inimigo)
- [ ] Cenário desenhado
- [ ] Sistema de animação no código (o Claude faz)

Prompt exemplo:
```text
Coloquei em jogo/assets/heroi-andando.png uma folha de sprites com
6 quadros de 64x64 pixels, lado a lado. Faça o herói usar essa
animação quando estiver andando, a uns 10 quadros por segundo.
O resto continua como está.
```
Veja ferramentas de arte na [aula 7](07-arte-som-e-publicacao.md).

**Pronto quando:** um print do jogo dá vontade de jogar.

---

## Etapa 6 · Som e música
Tarefas:
- [ ] Som de soco acertando e errando (são diferentes!)
- [ ] Som de dano no jogador, de inimigo caindo, de pegar comida
- [ ] Música da fase e música do chefe
- [ ] Controle de volume / botão de mudo (tecla M)

Prompt exemplo:
```text
Adicione efeitos sonoros. Os arquivos estão em jogo/assets/sons/.
Toque "soco.ogg" quando um soco acertar e "vento.ogg" quando errar.
Varie um pouquinho o tom a cada vez, para não ficar repetitivo.
```

---

## Etapa 7 · Telas e interface
Tarefas:
- [ ] Tela de título ("Aperte ENTER")
- [ ] Pausa (tecla P ou ESC)
- [ ] HUD: retrato e barra de vida do herói, vidas extras, pontos
- [ ] Barra de vida do inimigo que você está acertando
- [ ] Tela de vitória e de game over, com "Continuar?"
- [ ] Suporte a controle (gamepad) — fácil no navegador!

---

## Etapa 8 · Chefe, polimento e lançamento
Tarefas:
- [ ] Chefe com 2 ou 3 ataques diferentes e um padrão que dá para aprender
- [ ] Balanceamento: peça para 3 amigos jogarem e anote onde morreram/se entediaram
- [ ] Ajustar dificuldade no config.js
- [ ] Publicar no GitHub Pages e/ou itch.io ([aula 7](07-arte-som-e-publicacao.md))
- [ ] Comemorar 🎉

Prompt exemplo:
```text
Vamos criar o chefe. Entre no Modo plano. Ideia: um lutador grandão
com 3 ataques — investida em linha reta, soco no chão que causa
tremor, e agarrão. Entre os ataques ele fica cansado por 2 segundos
(é a hora de bater nele). Proponha um plano em passos pequenos, cada
um testável separadamente.
```

---

## E depois da versão 1?

Só depois de lançar a primeira versão completa, pense em: segundo jogador no mesmo teclado, mais fases, mais heróis, armas no chão, golpes especiais. A lista de issues com etiqueta `ideia` vai estar cheia — escolha as melhores.

➡️ Próxima: [Aula 7 — Arte, som e publicação](07-arte-som-e-publicacao.md)
