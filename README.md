# Portfólio — Lívia Gomes

Site estático em HTML, CSS e JavaScript puros (sem build, sem dependências).
Publicado em **https://livdev.com.br** via GitHub Pages.

## Conceito

O portfólio é o **livOS**, um sistema operacional em pixel art. Em telas grandes, cada
seção é uma janela; no celular, no modo de leitura e sem JavaScript, a mesma página
vira uma rolagem normal.

## Estrutura

```
portfolio/
├── index.html          # conteúdo da página (uma <section class="win"> por janela)
├── CNAME               # domínio do GitHub Pages (não apagar)
├── css/
│   ├── tokens.css      # cores, fontes e bordas (identidade visual)
│   ├── base.css        # reset, botões, listas e acessibilidade
│   ├── desktop.css     # capa, ícones, barra de tarefas, menu Iniciar, Byte
│   ├── windows.css     # moldura das janelas e impressão
│   └── apps.css        # conteúdo de cada janela
├── js/
│   ├── mode.js         # escolhe entre desktop e leitura antes da página pintar
│   ├── main.js         # inicia os módulos
│   ├── sprites.js      # ícones, Lívia e Byte em pixel art
│   ├── scenery.js      # cenário, que acompanha a hora do dia
│   ├── windows.js      # abrir, arrastar, minimizar, maximizar e fechar
│   ├── desktop.js      # menu Iniciar, tela de desligar, relógio
│   ├── byte.js         # mascote Byte
│   └── apps.js         # Paint, pastas de projetos, abas, instalador e mensagem
└── img/
```

## Rodar localmente

```bash
python -m http.server 8000
```

Depois abra http://localhost:8000.

## Onde mexer

| Quero... | Arquivo |
|---|---|
| Trocar cores ou fontes | `css/tokens.css` |
| Editar textos, links e certificados | `index.html` |
| Mudar um desenho em pixel | `js/sprites.js` (cada item é `[cor, x, y, largura, altura]`) |
| Mudar as falas do Byte | `js/byte.js` |
| Ajustar as animações | `css/motion.css` e `js/motion.js` |
| Mudar a Lívia ou o Cheddar | `js/dupla.js` e as imagens `img/livia-*.webp` e `img/cheddar-*.png` |
| Adicionar um projeto | copiar um `<article class="pasta">` e um link em `.fichario__abas` |
| Adicionar um certificado | copiar uma linha da tabela em `#merito` |

## Publicação

GitHub Pages, branch `main`, pasta raiz. O arquivo `CNAME` contém `livdev.com.br`
e o DNS (registros A e CNAME do `www`) é configurado no Registro.br.
