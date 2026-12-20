# Aula 1 — O mapa geral

Antes de mexer em qualquer coisa, vale entender **quem faz o quê**. Pense numa pequena produtora de jogos:

| Ferramenta | Papel na "produtora" | O que faz na prática |
|-----------|---------------------|----------------------|
| **Você** | Diretor(a) criativo(a) e testador(a) | Decide como o jogo deve ser, testa, aprova ou pede ajustes. |
| **Claude (aba Code do app)** | Programador(a) da equipe | Escreve e altera os arquivos do jogo, explica o que fez, salva versões no Git. |
| **Navegador (Chrome, Safari)** | A "sala de testes" | É onde o jogo roda. Nosso jogo é feito para o navegador. |
| **Git** | O "botão de salvar com histórico" | Guarda cada versão do projeto. Dá para voltar no tempo se algo quebrar. |
| **GitHub** | O "arquivo na nuvem" + quadro de tarefas | Guarda o projeto na internet, organiza a lista de tarefas e pode publicar o jogo. |
| **GitHub Desktop** | Janela visual do Git | Mostra o histórico e as mudanças com botões, sem digitar comandos. |
| **VS Code** (opcional) | Lupa para ler o código | Só se você quiser espiar os arquivos. Não é obrigatório. |

Você já tem **todos** esses instalados no seu Mac (eu conferi): Git, GitHub CLI (já logado), GitHub Desktop e VS Code.

## Como um dia de trabalho funciona

```
 ┌─────────────┐   1. escolho    ┌─────────────┐  2. peço ao   ┌─────────────┐
 │   GitHub    │ ──────────────▶ │    Você     │ ────────────▶ │   Claude    │
 │ (tarefas)   │   uma tarefa    │             │    Claude     │ (programa)  │
 └─────────────┘                 └─────────────┘               └─────────────┘
        ▲                              ▲                              │
        │ 5. Claude salva e            │ 4. funcionou? aprovo         │ 3. altera os
        │    envia (commit + push)     │    não? descrevo o problema  │    arquivos
        │    e fecha a tarefa          │                              ▼
        └──────────────────────────────┴────────────────────── 🎮 testo no navegador
```

1. No GitHub há uma lista de tarefas (chamadas **issues**). Você escolhe uma.
2. Você pede ao Claude para fazer aquela tarefa.
3. O Claude altera os arquivos.
4. Você testa o jogo no navegador. Funcionou? Aprove. Não? Descreva o que viu.
5. O Claude salva a versão (**commit**), envia para o GitHub (**push**) e fecha a tarefa.

Repita. É isso. Um jogo é feito de algumas centenas dessas voltinhas.

## Por que um jogo de navegador (HTML + JavaScript)?

Existem motores de jogo famosos (Godot, Unity, GameMaker). Para quem **não programa e vai trabalhar com o Claude**, o navegador é a melhor escolha para começar:

- **Nada para instalar**: o jogo abre com dois cliques.
- **Tudo é texto**: o Claude lê e escreve texto muito bem. Em motores como Unity, muita coisa é feita clicando em janelas que o Claude não enxerga.
- **O Claude consegue testar**: ele pode abrir o jogo no navegador embutido do app, ver a tela e conferir se a mudança funcionou.
- **Publicar é grátis**: com um clique o GitHub coloca o jogo num link para os amigos jogarem (aula 7).

Se um dia o jogo crescer muito, dá para pedir ao Claude para migrar para uma biblioteca de jogos como o **Phaser**. Mas não comece por aí.

## O que é um beat 'em up (e o que isso exige do jogo)

Beat 'em up é o gênero de "sair na porrada andando pela rua": você anda da esquerda para a direita, grupos de inimigos aparecem, você precisa derrotá-los para seguir.

O que torna o gênero especial (e o que vamos construir aos poucos):

- **Chão com profundidade (2,5D)**: o personagem anda para cima/baixo na tela, como se fosse para o fundo/frente da rua. Só acerta quem está na mesma "faixa".
- **Combos**: socos seguidos que terminam num golpe forte que derruba.
- **Sensação de impacto**: o jogo "congela" uma fração de segundo no acerto, o inimigo pisca e é empurrado.
- **Ondas e trava de tela**: a câmera para até você vencer o grupo; depois aparece "VAI →".
- **Variedade de inimigos e um chefe** no fim da fase.

## ✅ Exercício

1. Jogue o protótipo (`jogo/index.html`) por 2 minutos.
2. Anote num papel **3 coisas que você gostou** e **3 coisas que quer mudar**. Essa lista vai virar suas primeiras tarefas no GitHub na aula 5.

➡️ Próxima: [Aula 2 — Preparando o computador](02-preparando-o-computador.md)
