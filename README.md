# 🥊 Rua Brava — aprendendo a criar um beat 'em up com o Claude

Este projeto tem **duas partes**:

1. **Um curso** (pasta `curso/`) que ensina, passo a passo e sem exigir que você saiba programar, como usar o **Claude**, o **GitHub** e outras ferramentas para criar um jogo.
2. **Um jogo de verdade** (pasta `jogo/`): um protótipo de beat 'em up 2D que já funciona e que você vai melhorar, aula após aula, conversando com o Claude.

> "Rua Brava" é só um nome provisório. Troque à vontade, o jogo é seu.

---

## ▶️ Jogue agora (30 segundos)

1. Abra a pasta `jogo/` no Finder.
2. Dê dois cliques em `index.html`. O jogo abre no navegador.
3. Controles: **setas** ou **WASD** para andar, **J** para socar (aperte várias vezes para fazer um combo), **K** para pular.

Pronto: você já tem um jogo rodando. Agora vamos aprender a fazê-lo crescer.

---

## 📚 Ordem das aulas

| # | Aula | O que você vai aprender | Tempo |
|---|------|------------------------|-------|
| 1 | [O mapa geral](curso/01-o-mapa-geral.md) | Quem é quem: Claude, GitHub, navegador, editor. Como tudo se encaixa. | 10 min |
| 2 | [Preparando o computador](curso/02-preparando-o-computador.md) | Conferir o que já está instalado e criar o repositório. | 20 min |
| 3 | [Conversando com o Claude](curso/03-conversando-com-o-claude.md) | Como escrever bons pedidos (prompts), com exemplos bons e ruins. | 30 min |
| 4 | [GitHub na prática](curso/04-github-na-pratica.md) | Commit, push, branch, pull request — sem decorar comandos. | 30 min |
| 5 | [Gestão de tarefas no GitHub](curso/05-tarefas-no-github.md) | Issues, etiquetas, marcos e o quadro Kanban. | 30 min |
| 6 | [O roteiro do jogo](curso/06-roteiro-do-jogo.md) | As 8 etapas para construir o beat 'em up, com prompts prontos. | referência |
| 7 | [Arte, som e publicação](curso/07-arte-som-e-publicacao.md) | Ferramentas gratuitas, licenças e como colocar o jogo na internet. | 20 min |
| 8 | [Quando algo dá errado](curso/08-quando-algo-da-errado.md) | Como sair de enrascadas sem pânico. | referência |
| 9 | [Glossário](curso/09-glossario.md) | Todas as palavras estranhas, explicadas. | referência |

## 🧰 Material de apoio

- [`modelos/cola-de-prompts.md`](modelos/cola-de-prompts.md) — pedidos prontos para copiar e colar.
- [`docs/documento-do-jogo.md`](docs/documento-do-jogo.md) — o "documento do jogo" (a ideia do jogo numa página).
- [`CLAUDE.md`](CLAUDE.md) — as instruções que o Claude lê sozinho toda vez que trabalha neste projeto.
- [`jogo/config.js`](jogo/config.js) — os números do jogo (velocidade, força, vida). Você pode mexer sem medo.
- `.github/ISSUE_TEMPLATE/` — formulários prontos para criar tarefas e relatar bugs no GitHub.

---

## 🧭 A regra de ouro deste curso

> **Passos pequenos. Teste sempre. Salve (commit) quando funcionar.**

Pedir "faça o jogo inteiro" dá errado. Pedir "faça o inimigo piscar em vermelho quando levar um soco" dá certo. O curso inteiro é sobre transformar um sonho grande em muitos pedidos pequenos.
