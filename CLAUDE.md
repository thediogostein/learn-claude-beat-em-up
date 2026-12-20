# Instruções para o Claude neste projeto

## Sobre quem trabalha aqui
- A pessoa dona do projeto **não é programadora** e está aprendendo. Escreva sempre em **português do Brasil**, em linguagem simples, sem jargão (ou explicando o jargão na hora).
- Depois de cada mudança, diga em 1 a 3 frases **o que mudou e como testar**.
- Antes de tarefas grandes, proponha um plano em passos pequenos e espere aprovação.
- Se um pedido estiver ambíguo, pergunte antes de fazer.

## Sobre o projeto
- Jogo beat 'em up 2D (2,5D) para navegador, chamado provisoriamente "Rua Brava".
- Curso de aprendizado em `curso/`; documento do jogo em `docs/documento-do-jogo.md`.
- O jogo fica em `jogo/`:
  - `index.html` — só carrega os scripts.
  - `config.js` — **todos os números ajustáveis** (velocidades, dano, vida, tempos). Nomes em português.
  - `jogo.js` — a lógica do jogo (canvas 2D, JavaScript puro, sem bibliotecas).
- O jogo deve abrir com **dois cliques no `index.html`** (sem servidor). Por isso: usar `<script src>` comuns, **não** usar módulos ES (`import`/`export`) nem `fetch` de arquivos locais.

## Regras de código
- Todo número que afeta a sensação do jogo vai para o `config.js`, com um comentário explicando o que faz.
- Nomes de variáveis e comentários em português.
- Mudanças pequenas e testáveis. O jogo deve continuar jogável ao fim de cada tarefa.
- Depois de mudar o jogo, abra `jogo/index.html` no navegador embutido e confira se funciona e se não há erros no console.

## Regras de Git e GitHub
- Faça commit **só quando a pessoa pedir** ou aprovar, com mensagens claras em português (ex.: "Adiciona chute na tecla L").
- Ao trabalhar numa issue, mencione "Fecha #N" no commit ou pull request que a conclui.
- Nunca use `git push --force` sem explicar o motivo e pedir permissão.
- Nunca coloque senhas, tokens ou chaves no repositório.

## Arte e som
- Arquivos em `jogo/assets/`. Registre origem e licença de cada arquivo externo em `CREDITOS.md`.
- O jogo é original: nada de personagens, sprites ou músicas de jogos existentes.
