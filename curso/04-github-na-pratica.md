# Aula 4 — GitHub na prática

Você **não precisa decorar comandos**. O Claude digita os comandos por você. Mas precisa entender **as ideias**, para saber o que pedir e o que está acontecendo.

---

## As 6 ideias essenciais (com analogias)

### 1. Repositório — o álbum do projeto
A pasta do projeto + o histórico completo de todas as versões. Existe uma cópia no seu Mac (**local**) e uma no GitHub (**remota**).

### 2. Commit — uma foto do projeto
Um commit é um "salvar" com legenda. Cada commit é uma foto do projeto inteiro naquele momento, com uma mensagem explicando o que mudou:
```
✔ Adiciona chute na tecla L
✔ Inimigo pisca em vermelho ao levar dano
✔ Corrige jogador travando na borda
```
**Regra:** funcionou e você testou? Commit. Mensagens claras ajudam muito no futuro.

### 3. Push — mandar as fotos para a nuvem
O commit fica só no seu Mac até você fazer **push** (empurrar) para o GitHub. Se o computador quebrar, o que foi enviado está salvo.

### 4. Pull — trazer da nuvem
O contrário do push: baixa para o seu Mac o que está no GitHub (útil se você editou algo pelo site ou trabalha em dois computadores).

### 5. Branch — um universo paralelo
Uma **branch** (ramo) é uma cópia do projeto onde você pode experimentar sem estragar a versão principal (chamada `main`).
```
main      ●───●───●─────────────●  ← versão que sempre funciona
               \               /
chute           ●───●───●─────     ← experimento do chute
```
Deu certo? A branch é juntada de volta na `main` (**merge**). Deu errado? Joga fora, e a `main` nem ficou sabendo.

### 6. Pull Request (PR) — pedir para juntar
Um **pull request** é uma página no GitHub que diz: "quero juntar a branch `chute` na `main`; aqui está o que mudou". Você revisa, aprova e clica em **Merge**. Mesmo trabalhando sozinho(a), é um ótimo hábito: deixa registrado o que entrou e por quê.

---

## Dois jeitos de trabalhar

### Jeito simples (recomendado para as primeiras semanas)
Tudo direto na `main`:
```text
Funcionou! Faça um commit com uma mensagem clara e dê push.
```

### Jeito profissional (quando se sentir confiante)
Uma branch por tarefa + pull request:
```text
Vamos trabalhar na issue #7 (adicionar chute).
Crie uma branch para ela antes de começar.
```
…trabalho, testes, ajustes…
```text
Tudo certo. Faça commit, push e abra um pull request que feche a issue #7.
```
Depois você abre o link do PR, olha a aba **Files changed** (o que mudou, em verde e vermelho) e clica em **Merge pull request**.

> 💡 Escrever "Fecha #7" (ou "Closes #7") na descrição do PR faz o GitHub fechar a issue 7 sozinho quando o PR for juntado.

---

## Pedidos prontos para o dia a dia

| Situação | O que dizer ao Claude |
|----------|----------------------|
| Salvar o que funciona | "Faça commit com uma mensagem clara e dê push." |
| Ver o que mudou | "O que mudou desde o último commit? Resuma em português simples." |
| Desfazer tudo que não foi salvo | "Descarte todas as mudanças desde o último commit." |
| Voltar no tempo | "Me mostre os últimos 10 commits. Quero voltar o jogo para como estava em 'Adiciona chute'." |
| Experimentar sem medo | "Crie uma branch chamada 'teste-pulo-duplo' para eu experimentar." |
| Abandonar o experimento | "Não gostei. Volte para a main e apague a branch 'teste-pulo-duplo'." |
| Status geral | "Estou na main? Tem algo sem commit? Tem algo que não foi enviado ao GitHub?" |

## Onde enxergar tudo isso

- **GitHub Desktop → History**: lista de commits. Clique em um para ver o que mudou.
- **Site do GitHub → Commits** (acima da lista de arquivos): o mesmo, na nuvem.
- **App do Claude → painel de diferenças (diff)**: mostra o que o Claude mudou na sessão atual.

## ⚠️ Cuidados

- **Nunca coloque senhas ou chaves no projeto.** Repositórios públicos são vistos por todo mundo.
- **"Force push"** reescreve o histórico na nuvem. Se o Claude sugerir isso, pergunte por quê antes de aceitar.
- **Arquivos enormes** (vídeos, músicas longas em WAV) deixam o repositório pesado. Prefira `.ogg`/`.mp3` e imagens `.png` pequenas.

## ✅ Exercício

1. Peça ao Claude: "Crie uma branch chamada 'cor-do-chao'. Mude a cor do chão para um tom de roxo escuro. Faça commit, push e abra um pull request."
2. Abra o pull request no GitHub, olhe a aba **Files changed** e clique em **Merge**.
3. Peça ao Claude: "Volte para a main e traga as novidades do GitHub (pull)."
4. Abra o GitHub Desktop e veja o histórico. Você acabou de fazer o ciclo completo! 🎉

➡️ Próxima: [Aula 5 — Gestão de tarefas no GitHub](05-tarefas-no-github.md)
