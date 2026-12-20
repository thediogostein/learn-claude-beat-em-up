# Aula 7 — Arte, som e publicação

O Claude escreve código muito bem, mas **arte e música de qualidade vêm de outras ferramentas** (ou de pessoas). Aqui estão as opções, das mais fáceis às mais trabalhosas.

---

## 🎨 Arte

### Ferramentas para desenhar pixel art
| Ferramenta | Preço | Observação |
|-----------|-------|-----------|
| **Piskel** (piskelapp.com) | Grátis, no navegador | O mais fácil para começar. Exporta folha de sprites (spritesheet). |
| **Aseprite** | Pago (barato) | O padrão da indústria indie para pixel art e animação. |
| **LibreSprite** | Grátis | Versão gratuita e mais antiga do Aseprite. |

### Pacotes de arte prontos
- **Kenney.nl** — milhares de imagens e sons com licença **CC0** (uso livre, inclusive comercial).
- **OpenGameArt.org** — muita coisa grátis; **confira a licença de cada item**.
- **itch.io → Game Assets** — pacotes grátis e pagos, muitos de beat 'em up e lutadores.

### Licenças em 1 minuto
| Licença | Pode usar? | Precisa dar crédito? |
|---------|-----------|---------------------|
| **CC0** | Sim, para tudo | Não (mas é gentil) |
| **CC-BY** | Sim, para tudo | **Sim**, numa tela de créditos |
| **CC-BY-SA** | Sim | Sim, e o que você criar a partir dela deve ter a mesma licença |
| **CC-BY-NC** | Só sem fins lucrativos | Sim |
| Sem licença informada | ❌ Não use | — |

> 💡 Peça ao Claude: "Crie um arquivo CREDITOS.md e anote de onde veio cada arquivo da pasta assets, com a licença." Faça isso **sempre** que adicionar algo de fora.

### ⚠️ Original, não cópia
Use jogos clássicos como **inspiração** de sensação e ritmo, mas não copie personagens, cenários, sprites ou músicas de jogos existentes. Além de ser ilegal publicar, seu jogo fica muito mais interessante com a sua cara.

### Dicas para pixel art de beat 'em up
- Personagens de **48 a 96 pixels de altura** são um bom tamanho.
- Comece com **poucas cores** (uma paleta de 16 a 32 cores dá unidade ao jogo).
- O mínimo de animações: parado (2-4 quadros), andando (4-6), soco (2-3 por golpe), dano (1-2), caído (1).
- Para os inimigos, **recolorir** o mesmo desenho é um truque clássico do gênero.

---

## 🔊 Som

| Ferramenta | Para quê |
|-----------|----------|
| **jsfxr** (sfxr.me) | Gera efeitos sonoros retrô no navegador com um clique (socos, pulos, moedas). Grátis. |
| **Kenney.nl** / **OpenGameArt** | Efeitos e músicas prontos. |
| **Freesound.org** | Sons reais (confira a licença). |
| **Audacity** | Cortar e ajustar volume de sons. Grátis. |

Formato recomendado: **.ogg** ou **.mp3**, curtos e leves.

---

## 🌍 Publicação

### Opção A — GitHub Pages (grátis, em minutos)
Funciona para repositórios **públicos** no plano grátis.
```text
Quero publicar o jogo no GitHub Pages. Ative o Pages neste repositório
a partir da branch main e me diga qual será o link para jogar.
Se for algo que eu precise fazer no site, me guie clique por clique.
```
O jogo fica em um endereço como `https://SEU-USUARIO.github.io/learn-claude-beat-em-up/jogo/`. Toda vez que você fizer push, o site atualiza sozinho em 1 ou 2 minutos.

### Opção B — itch.io (a "loja" dos jogos independentes)
1. Crie uma conta em itch.io.
2. Peça ao Claude: "Gere um arquivo .zip da pasta jogo pronto para subir no itch.io como jogo HTML."
3. No itch.io: **Upload new project → Kind of project: HTML** → envie o .zip → marque "This file will be played in the browser".
4. Pode ser gratuito, "pague quanto quiser" ou pago.

### Antes de publicar, confira
- [ ] Todos os assets têm licença que permite publicar (e estão no CREDITOS.md)
- [ ] O jogo funciona no Chrome **e** no Safari
- [ ] Há uma tela de título explicando os controles
- [ ] Você pediu para pelo menos 2 pessoas jogarem

➡️ Próxima: [Aula 8 — Quando algo dá errado](08-quando-algo-da-errado.md)
