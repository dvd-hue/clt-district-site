# CLT District

Site da CLT District, equipe de tradução de fã para fã das obras da Project Moon para o português brasileiro. Implementado a partir do mockup do Figma "CLT mockup".

Feito como o site da equipe (i-ribas/clt-district-website): **TypeScript puro e Tailwind CSS**, com Vite, sem framework. Deploy no Cloudflare com wrangler.

## Como rodar

```sh
npm install
npm run dev      # servidor de desenvolvimento
npm run build    # build de produção em dist/
npm run lint     # oxlint
npm run deploy   # build e publicação no Cloudflare (wrangler)
```

## Estrutura

```
index.html                  página inicial, com todas as seções
limbuscompany.html          página de cada obra
leviathan.html
distortiondetective.html
src/
  scripts/
    main.ts, limbuscompany.ts, ...   script de entrada de cada página
    page.ts                 monta a página: barra de navegação, fundos e seções
    navigation.ts           troca de seção (roda do mouse, swipe, teclado, links)
    layout.ts               escala das composições e pontos de quebra
    theme.ts                tema claro/escuro
    dom.ts                  h(), o ajudante que cria os elementos
    content.ts              textos, capítulos, perguntas e equipe
    assets.ts               imagens por nome de arquivo
    components/             barra de navegação, menu mobile, fundos, widgets
    sections/               uma seção por arquivo (home, limbus, faq, ...)
  styles/main.css           Tailwind, cores dos temas e as transições
  assets/images/            imagens por categoria (backgrounds, shapes, ...)
```

## Como o site funciona

- **Uma tela por seção.** A página não rola: Início, Limbus Company, Leviatã, Detetive da Distorção, FAQ e Equipe ocupam a tela inteira, uma de cada vez. Roda do mouse, swipe, teclado (↑/↓, Page Up/Down, espaço, Home/End) e links `#secao` trocam de seção com deslize e fade (`navigation.ts`).
- **Páginas das obras.** Cada obra tem também sua própria página, só com a sua seção. De lá, o menu leva às outras obras e às seções da inicial (`./#faq`).
- **Composições do Figma escaladas.** Cada seção desenha o frame do Figma no tamanho original (1920×1080 no desktop, 360×800 abaixo de 768 px) e o escala para caber na janela com a variável CSS `--s` (`components/section.ts`). Os enfeites que saem pelas bordas ficam presos aos cantos da tela com `corner()`.
- **Estilo.** Classes utilitárias do Tailwind no próprio markup das seções; as cores que mudam com o tema são variáveis (`bg-banner-yellow`, `text-faq-q`, ...) definidas em `main.css`.
- **Fundos.** Ficam numa camada fixa (`components/backgrounds.ts`): o fundo do Início fica sempre por baixo e o da seção atual aparece por cima em crossfade.
- **Tema.** Claro ou escuro (classe `dark` no `<html>`), salvo no navegador; o padrão segue o sistema. Imagens que mudam com o tema trocam de `src` sem reconstruir a página.

## Conteúdo

Textos, capítulos, perguntas e equipe ficam em `src/scripts/content.ts`. Alguns ainda são provisórios, como no mockup (Lorem ipsum e links `#` marcados com `TODO`).

---

"Limbus Company", "Leviathan" e "Distortion Detective" são marcas registradas da Project Moon Co., Ltd.
