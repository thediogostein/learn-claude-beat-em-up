# Aula 2 — Preparando o computador

Boa notícia: seu Mac já está quase pronto. Eu conferi e você já tem:

- ✅ **Git** (o "salvar com histórico")
- ✅ **GitHub CLI** (`gh`), já conectado à sua conta do GitHub — é ele que deixa o Claude criar tarefas e repositórios por você
- ✅ **GitHub Desktop**
- ✅ **VS Code**
- ✅ **Node.js** e **Homebrew** (não vamos precisar agora, mas é bom ter)

Então esta aula é só sobre **guardar o projeto num lugar fixo** e **colocá-lo no GitHub**.

---

## Passo 1 — Guardar o projeto numa pasta sua

O projeto precisa morar numa pasta fixa do seu computador (por exemplo, dentro de `Documentos` ou de uma pasta `Code`). Se ele foi criado numa pasta temporária de uma conversa, o app oferece guardar os arquivos numa pasta permanente logo abaixo da resposta do Claude.

> 💡 **Uma sessão por tarefa, não por alteração.** Sempre que for começar uma **tarefa nova** (por exemplo, "adicionar chute"), abra uma **nova sessão** na aba **Code** do app do Claude e escolha a pasta do projeto. Dentro dessa sessão, faça tudo o que for daquela tarefa: o pedido, os ajustes ("ficou lento, acelera"), as correções e o commit no final. Terminou e salvou? A próxima tarefa ganha uma sessão nova. A explicação completa do porquê está na [aula 3](03-conversando-com-o-claude.md#sessões-uma-por-tarefa-não-uma-por-alteração).
>
> Exceção: esta preparação inteira (aulas 2 a 5 — criar o repositório, etiquetas, quadro e primeiras tarefas) conta como **uma tarefa só**. Pode fazer tudo na mesma sessão.

## Passo 2 — Entender os modos de permissão

Na caixa de mensagem do app, há um seletor de modo. Os principais:

| Modo | O que acontece | Quando usar |
|------|----------------|-------------|
| **Pedir permissão** | O Claude pergunta antes de editar arquivos ou rodar comandos. | No começo, para ver e aprender o que ele faz. |
| **Aceitar edições** | Ele edita arquivos sem perguntar (comandos ainda pedem). | Quando você já se sentir confortável. |
| **Modo plano** | Ele só pensa e propõe um plano, sem mexer em nada. | Antes de tarefas grandes (veja a aula 3). |

Comece em **Pedir permissão**. Ler o que ele pede para fazer é uma ótima aula grátis.

## Passo 3 — Criar o repositório no GitHub (o Claude faz por você)

Um **repositório** é a pasta do projeto com todo o histórico de versões. Abra uma sessão na pasta do projeto e mande:

```text
Quero colocar este projeto no GitHub. Por favor:
1. Transforme esta pasta num repositório Git.
2. Faça o primeiro commit com a mensagem "Projeto inicial".
3. Crie um repositório PÚBLICO no meu GitHub chamado "learn-claude-beat-em-up" e envie tudo para lá.
4. Me passe o link do repositório.
Explique cada passo em português simples, porque estou aprendendo.
```

**Público ou privado?**
- **Público**: qualquer pessoa vê o código. Permite publicar o jogo de graça no GitHub Pages (aula 7).
- **Privado**: só você vê. Publicar no GitHub Pages exige plano pago — mas você ainda pode publicar no itch.io.

Para um projeto de aprendizado, público costuma ser o mais prático. A decisão é sua.

## Passo 4 — Abrir no GitHub Desktop (para "ver" o Git)

1. Abra o **GitHub Desktop**.
2. Menu **File → Add Local Repository…** e escolha a pasta do projeto (`learn-claude-beat-em-up`).
3. Na aba **History** você verá o commit "Projeto inicial".

Você não precisa usar o GitHub Desktop para nada — o Claude faz os commits. Ele serve como uma **janela** para você enxergar o histórico e o que mudou em cada versão.

## Passo 5 — Conhecer o site do GitHub

Abra o link do repositório que o Claude te passou. Repare nas abas:

- **Code**: os arquivos. O `README.md` aparece embaixo, como página inicial.
- **Issues**: a lista de tarefas e bugs (aula 5).
- **Pull requests**: propostas de mudança esperando aprovação (aula 4).
- **Projects**: o quadro Kanban (aula 5).
- **Settings → Pages**: onde se publica o jogo (aula 7).

## ✅ Exercício

1. Faça os passos 1 a 4.
2. No site do GitHub, clique em `jogo/config.js` e depois no ícone de **lápis** ✏️. Você está vendo o código no navegador — não precisa mudar nada, só repare que dá para ler. Saia sem salvar.

➡️ Próxima: [Aula 3 — Conversando com o Claude](03-conversando-com-o-claude.md)
