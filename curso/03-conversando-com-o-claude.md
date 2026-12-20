# Aula 3 — Conversando com o Claude (a arte do prompt)

Um **prompt** é simplesmente o pedido que você escreve para o Claude. A qualidade do resultado depende muito da qualidade do pedido. A boa notícia: não precisa de palavras mágicas. Precisa de **clareza**, como se você explicasse para um colega muito competente que acabou de chegar na equipe.

---

## A fórmula C.O.D.T.

Use estas 4 partes sempre que o pedido não for trivial:

| Letra | Parte | Pergunta que responde | Exemplo |
|-------|-------|----------------------|---------|
| **C** | Contexto | Onde estamos? O que já existe? | "No nosso beat 'em up, o jogador já tem um combo de 3 socos." |
| **O** | Objetivo | O que você quer? | "Quero adicionar um chute." |
| **D** | Detalhes | Como deve ser? Regras, números, sensação. | "Tecla L. Mais lento que o soco, mas empurra o inimigo para longe. Não faz parte do combo." |
| **T** | Teste | Como você vai saber que deu certo? | "Vou testar chutando um inimigo e ver se ele voa uns 2 corpos de distância." |

### ❌ Pedido ruim
```text
coloca um chute
```
O Claude vai ter que adivinhar tudo: tecla, força, velocidade, animação. Pode até ficar bom, mas provavelmente não do jeito que você imaginou.

### ✅ Pedido bom
```text
No nosso beat 'em up, o jogador já tem um combo de 3 socos (tecla J).
Quero adicionar um CHUTE na tecla L.
- Mais lento que o soco (uns 0,4 segundo), mas com alcance um pouco maior.
- Empurra o inimigo para longe e o derruba no chão.
- Não faz parte do combo de socos.
- Coloque os números (dano, alcance, força do empurrão) no config.js,
  para eu poder ajustar depois.
Vou testar chutando um inimigo: ele deve voar mais ou menos 2 corpos de distância e cair.
```

---

## 7 hábitos que fazem toda a diferença

### 1. Um pedido = uma coisa
Não peça "chute, pulo e menu" juntos. Faça o chute, teste, salve. Depois o próximo. Se algo quebrar, você sabe exatamente o que foi.

### 2. Peça para ele perguntar antes
Quando você não sabe bem o que quer:
```text
Quero que os inimigos fiquem mais espertos. Antes de mexer em qualquer
coisa, me faça até 5 perguntas para entender o que eu quero.
```

### 3. Use o Modo plano para tarefas grandes
Troque para **Modo plano** no seletor da caixa de mensagem. O Claude investiga o projeto e propõe um plano sem alterar nada. Você lê, ajusta e aprova. Ideal para coisas como "adicionar um chefe" ou "criar o menu".

### 4. Descreva bugs como um bom testador
Use sempre o trio **fiz → esperava → aconteceu**:
```text
BUG: Fiz: andei até a borda direita e dei um soco.
Esperava: o soco acertar o inimigo que estava ali.
Aconteceu: o inimigo não levou dano e o jogador ficou travado sem andar.
Acontece sempre que estou encostado na borda.
```

### 5. Mande imagens
Você pode arrastar um print da tela (⌘ + Shift + 4 no Mac) para a caixa de mensagem. "Olha esse inimigo flutuando no canto" + imagem vale mais que um parágrafo. Também funciona com desenhos feitos à mão: fotografe um rascunho da fase e mande!

### 6. Peça para ele testar sozinho
```text
Depois de fazer a mudança, abra o jogo no navegador embutido,
jogue um pouco e me confirme que funcionou, com um print.
```

### 7. Peça explicações (você está aprendendo!)
```text
Explique o que você mudou como se eu tivesse 12 anos.
Em qual arquivo está o número que controla a velocidade do inimigo?
```

---

## O arquivo CLAUDE.md: a "memória" do projeto

Na raiz do projeto existe um arquivo chamado [`CLAUDE.md`](../CLAUDE.md). **O Claude lê esse arquivo sozinho no começo de toda sessão.** Nele estão as regras da casa: do que o jogo trata, como os arquivos estão organizados, e preferências como "explique em português simples".

Quando você perceber que repete a mesma instrução toda vez, peça:
```text
Adicione no CLAUDE.md a regra: "sempre coloque números ajustáveis no config.js".
```

## Sessões: uma por tarefa, não uma por alteração

Uma **sessão** é uma conversa com o Claude. A regra é:

> **Uma tarefa = uma sessão.** Uma tarefa é uma issue do GitHub, como "adicionar chute".

### O que fica na mesma sessão
Tudo que faz parte da mesma tarefa, mesmo que sejam muitas mensagens:
```text
Você: Adicione um chute na tecla L, mais lento e mais forte que o soco.
Você: Ficou lento demais, acelera uns 30%.
Você: Agora o inimigo não cai quando leva o chute. Corrige?
Você: Perfeito! Faz commit com "Fecha #7" e dá push.
```
👆 Quatro pedidos, **uma sessão só**. Não abra uma sessão nova para cada ajuste: o Claude precisa lembrar do que acabou de fazer.

### Quando abrir uma sessão nova
- ✅ A tarefa terminou e foi salva (commit). A próxima tarefa ganha uma sessão nova.
- ✅ O Claude ficou andando em círculos num problema (veja a [aula 8](08-quando-algo-da-errado.md)). Uma "cabeça fresca" ajuda.
- ✅ Você vai mudar de assunto. Por exemplo: estava no chute e quer mexer no menu.

### Por que não usar uma conversa só para o jogo inteiro?
1. **A conversa tem limite de memória.** Quando fica muito longa, o Claude resume as partes antigas e alguns detalhes se perdem.
2. **Assunto velho atrapalha.** Um bug resolvido há horas continua na conversa e pode confundir o Claude na tarefa nova.
3. **Fica mais lento e gasta mais do seu limite de uso.** A cada mensagem, o Claude relê a conversa inteira.

### "Mas a sessão nova não vai esquecer tudo?"
Não, porque a memória do projeto **não fica na conversa**. Ela fica em três lugares que toda sessão nova consegue ler:

| Onde | O que guarda |
|------|-------------|
| **O código + o histórico do Git** | Tudo que já foi feito |
| **O `CLAUDE.md`** | As regras da casa (lido automaticamente) |
| **As issues do GitHub** | O que falta fazer e onde você parou |

Por isso, no fim de uma sessão, vale pedir: *"Comente na issue #7 onde paramos e qual é o próximo passo."* A próxima sessão começa exatamente dali.

## Quando o Claude erra

Ele vai errar às vezes. Isso é normal. Caminhos:

1. **Descreva o erro** com o trio fiz/esperava/aconteceu. Na maioria das vezes, resolve.
2. **Errou duas vezes a mesma coisa?** Peça: "Pare. Explique o que você acha que está causando o problema antes de tentar de novo."
3. **Virou bagunça?** Peça: "Desfaça todas as mudanças desde o último commit." (Por isso salvamos sempre que algo funciona!)
4. **Ainda nada?** Comece uma sessão nova e descreva o problema do zero. Uma "cabeça fresca" ajuda.

## ✅ Exercício

Abra uma sessão na pasta do projeto e envie este pedido (é pequeno e seguro):
```text
No config.js, deixe o jogador 20% mais rápido. Depois me diga qual linha
você mudou e qual era o valor antes. Não faça commit ainda.
```
Teste o jogo. Gostou? Peça o commit. Não gostou? Peça para desfazer.

Depois, abra o `jogo/config.js` você mesmo(a) e mude outro número (por exemplo, `vidaDoInimigo`). Salve, recarregue o jogo. Parabéns: você programou. 🎉

➡️ Próxima: [Aula 4 — GitHub na prática](04-github-na-pratica.md)

📎 Guarde também: [cola de prompts](../modelos/cola-de-prompts.md)
