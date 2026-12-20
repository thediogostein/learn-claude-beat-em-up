# Aula 5 — Gestão de tarefas no GitHub

Um jogo tem centenas de pequenas tarefas. Sem organização, você esquece ideias, repete trabalho e perde a motivação. O GitHub tem tudo que é preciso para organizar isso, de graça.

---

## As 4 peças

### 1. Issue — um cartão de tarefa
Cada **issue** é uma tarefa, ideia ou bug, com número (#1, #2…), título, descrição e comentários.

Exemplo de uma boa issue:
```markdown
Título: Inimigo pisca em vermelho ao levar dano

## O que queremos
Quando um soco acerta o inimigo, ele fica vermelho por um instante.

## Por quê
Hoje é difícil saber se o soco acertou. Falta "sensação de impacto".

## Como saber que está pronto
- [ ] O inimigo fica vermelho por ~0,1 s ao levar qualquer golpe
- [ ] Funciona com vários inimigos ao mesmo tempo
- [ ] A duração do piscar está no config.js
```
A seção **"Como saber que está pronto"** (critérios de aceite) é a mais importante: é ela que você vai checar ao testar, e é ótima para colar no pedido ao Claude.

> Este projeto já vem com **formulários prontos** em `.github/ISSUE_TEMPLATE/`. Ao clicar em **New issue** no GitHub, você escolhe "Nova tarefa" ou "Relatar bug" e o formulário já vem preenchido com essas seções.

### 2. Labels — etiquetas coloridas
Servem para filtrar. Sugestão para o jogo:

| Etiqueta | Uso |
|----------|-----|
| `jogador` | Movimento, golpes, vida do herói |
| `inimigos` | Comportamento e tipos de inimigos |
| `fase` | Cenário, câmera, ondas |
| `arte` | Sprites, cores, efeitos visuais |
| `som` | Efeitos sonoros e música |
| `interface` | Menus, barra de vida, textos |
| `bug` | Algo que deveria funcionar e não funciona |
| `ideia` | Talvez um dia… (ainda não decidido) |
| `fácil` | Boa para um dia com pouco tempo |

### 3. Milestones — os marcos (etapas)
Um **milestone** agrupa issues de uma etapa. Vamos usar as 8 etapas do [roteiro do jogo](06-roteiro-do-jogo.md): "1 · Documento do jogo", "2 · Movimento e soco", "3 · Combate", e assim por diante. O GitHub mostra uma barra de progresso de cada marco. Ver a barra enchendo motiva muito!

### 4. Projects — o quadro Kanban
O **Project** é um quadro com colunas, onde cada issue é um cartão:

```
┌──────────────┬──────────────┬──────────────┬──────────────┐
│ 📥 A fazer    │ 🎯 Próximas   │ 🔨 Fazendo    │ ✅ Feito      │
├──────────────┼──────────────┼──────────────┼──────────────┤
│ #12 Chefe    │ #7 Chute     │ #5 Inimigo   │ #1 Documento │
│ #13 Música   │ #8 Pulo      │    pisca     │ #2 Repo      │
│ #14 Menu     │              │              │ #3 Soco      │
└──────────────┴──────────────┴──────────────┴──────────────┘
```
- **A fazer**: tudo que um dia será feito.
- **Próximas**: as 3 a 5 que você vai fazer em seguida. Escolha sempre daqui.
- **Fazendo**: no máximo **1 ou 2** ao mesmo tempo. Foco!
- **Feito**: a pilha de conquistas.

---

## Montando tudo (o Claude faz por você)

### Passo 1 — Dar permissão de "projects" ao GitHub CLI
Os quadros (Projects) precisam de uma permissão extra. Peça ao Claude:
```text
Verifique se o GitHub CLI tem permissão para gerenciar Projects.
Se não tiver, me diga exatamente o comando que eu devo rodar no terminal.
```
Normalmente é o comando abaixo, que abre o navegador para você confirmar (é você quem confirma o login, não o Claude):
```bash
gh auth refresh -s project
```

### Passo 2 — Criar etiquetas, marcos e o quadro
```text
No repositório learn-claude-beat-em-up no GitHub, por favor:
1. Crie as etiquetas listadas na aula 5 (curso/05-tarefas-no-github.md),
   cada uma com uma cor diferente.
2. Crie os 8 milestones do roteiro (curso/06-roteiro-do-jogo.md).
3. Crie um Project chamado "Rua Brava" ligado ao repositório.
Depois me passe os links e me explique como adicionar as colunas
"Próximas" e "Fazendo" no quadro pelo site, se não der para fazer por comando.
```

### Passo 3 — Criar as primeiras issues
Lembra da lista "3 coisas que quero mudar" da aula 1? Use-a:
```text
Crie issues no GitHub para cada item abaixo, usando o formato do
modelo "Nova tarefa" (.github/ISSUE_TEMPLATE/tarefa.md), com
critérios de aceite. Coloque etiquetas e o milestone certo,
e adicione todas ao Project "Rua Brava".

1. Inimigo pisca em vermelho ao levar dano
2. Adicionar chute na tecla L
3. Barra de vida mais bonita, com o nome do personagem
```
E para o roteiro inteiro:
```text
Leia curso/06-roteiro-do-jogo.md e crie issues para todas as tarefas
das etapas 2 e 3, cada uma no seu milestone, com critérios de aceite.
Antes de criar, me mostre a lista de títulos para eu aprovar.
```

---

## O ciclo diário (15 minutos ou 3 horas, tanto faz)

1. **Escolha** uma issue da coluna "Próximas" e mova para "Fazendo".
2. **Abra uma sessão nova** no Claude e diga:
   ```text
   Vamos trabalhar na issue #7. Leia a issue no GitHub e me diga
   como pretende fazer antes de começar.
   ```
3. **Teste** usando os critérios de aceite da issue.
4. **Ajuste** com o Claude até ficar bom.
5. **Feche**:
   ```text
   Pronto! Faça commit e push mencionando "Fecha #7" e mova a issue
   para "Feito" no Project.
   ```
6. **Ideia nova no meio do caminho?** Não desvie! Peça: "Crie uma issue com a etiqueta `ideia` para: inimigos que jogam garrafas." e continue o que estava fazendo.

## Dicas de ouro

- **Issue pequena é issue boa.** Se parece levar mais de uma sessão, quebre em duas.
- **Bug é prioridade.** Bug encontrado vira issue na hora, com o trio fiz/esperava/aconteceu.
- **Comente nas issues.** "Tentei X, não funcionou porque Y" — o você do futuro agradece.
- **Revisão semanal (10 min):** olhe o quadro, arraste 3 a 5 cartões para "Próximas", feche o que ficou velho.

## ✅ Exercício

1. Faça os passos 1 a 3.
2. Abra a aba **Issues** e a aba **Projects** no site do GitHub e explore.
3. Faça um ciclo diário completo com a issue "Inimigo pisca em vermelho".

➡️ Próxima: [Aula 6 — O roteiro do jogo](06-roteiro-do-jogo.md)
