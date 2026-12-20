# Aula 8 — Quando algo dá errado

Vai dar errado. Faz parte. Aqui está o "manual de emergência".

---

## 🟥 O jogo abre com a tela preta / em branco
Quase sempre é um erro no código que impede o jogo de começar.
```text
O jogo abre com a tela preta. Abra o jogo no navegador embutido,
leia o console (a lista de erros) e corrija.
```
Se quiser ver o erro você mesmo(a): no Chrome, aperte **⌘ + Option + J**. Mensagens em vermelho são erros. Copie e cole para o Claude.

## 🟧 Funcionava ontem e hoje não funciona
É para isso que existe o Git!
```text
O jogo funcionava ontem e hoje não. Compare a versão atual com os
commits de ontem, descubra o que quebrou e me explique antes de corrigir.
```
Ou, se quiser simplesmente voltar:
```text
Descarte as mudanças que não foram salvas e volte para o último commit.
```

## 🟨 O Claude está andando em círculos
Sinais: ele tenta a mesma correção várias vezes, ou cada correção quebra outra coisa.
1. Diga: **"Pare. Não altere mais nada. Explique qual você acha que é a causa e liste 3 hipóteses."**
2. Se continuar: descarte as mudanças, **comece uma sessão nova** e descreva o problema do zero, de forma curta.
3. Divida: "Esqueça o pulo duplo. Primeiro, faça só o jogador ficar no ar 1 segundo a mais."

## 🟩 A mudança ficou "quase" boa
Não refaça. Ajuste com números:
```text
O chute ficou bom, mas lento demais. Deixe 30% mais rápido.
```
Ou abra o `jogo/config.js` e ajuste você mesmo(a) — é o caminho mais rápido.

## 🟦 Problemas com o GitHub

| Mensagem / situação | O que pedir |
|--------------------|-------------|
| "rejected" / "non-fast-forward" ao dar push | "O push foi rejeitado. Traga as mudanças do GitHub primeiro, resolva o que for preciso e tente de novo. Me explique o que aconteceu." |
| "merge conflict" (conflito) | "Deu conflito. Me mostre o que está em conflito em português simples e me pergunte qual versão manter." |
| Editei um arquivo pelo site e agora está confuso | "Eu editei o config.js pelo site do GitHub. Sincronize o meu computador com o GitHub." |
| Não sei em que branch estou | "Em que branch estou? Tem algo sem commit?" |
| Fiz commit de algo que não devia | "Desfaça o último commit, mas mantenha os arquivos como estão." |

## 🟪 Problemas de permissão / login
- Se o Claude disser que o `gh` não está autenticado ou falta permissão, ele vai te passar um comando como `gh auth login` ou `gh auth refresh -s project`. **Rode você mesmo(a)** no terminal: ele abre o navegador para você confirmar. Nunca cole senhas ou tokens na conversa.

## 🧘 Regras para não se perder

1. **Commit sempre que algo funcionar.** Commit é barato; refazer trabalho é caro.
2. **Uma sessão por tarefa.**
3. **Teste depois de cada mudança**, não depois de cinco.
4. **Não entendeu? Pergunte.** "O que é um array?" é uma ótima pergunta. O Claude não se cansa.
5. **Cansou? Pare num ponto que funciona.** Faça commit, escreva na issue onde parou, e volte amanhã.

➡️ Próxima: [Aula 9 — Glossário](09-glossario.md)
