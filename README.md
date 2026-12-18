# willbiodev

Portfólio em português e inglês, feito com React, TypeScript, Vite e GSAP.

## Desenvolvimento

Use Node.js 22.12 ou superior. Na raiz do projeto, rode npm ci e depois npm run dev.
O Vite informa o endereço local no terminal. A porta padrão é 3000.

- npm run typecheck verifica o TypeScript.
- npm run build gera o site estático em dist.
- npm run preview serve a última versão de produção.

## Conteúdo

- constants.ts reúne o número de WhatsApp, as categorias, as faixas de preço, os projetos e os links. Os preços em reais e dólares são independentes.
- components/Contact.tsx prepara o texto da conversa. A mensagem só é enviada pelo visitante no WhatsApp.
- components/Hero.tsx e style.css compõem a capa. O fundo e a névoa usam valley.webp. As máscaras ridge.svg e hiker.svg separam o chão e o personagem de summit.webp. Ao trocar a foto, ajuste também as máscaras e o ponto de apoio dos pés em transform-origin.
- components/About.tsx usa o retrato em duas resoluções. As imagens ficam em public/images, e a imagem de compartilhamento fica em public/share.jpg.
- assets/cidade.mp4 contém a demonstração do app. O navegador só busca o vídeo quando o visitante abre os detalhes.
- components/NeonGame.tsx e translations.ts contêm o jogo e seus textos. O jogo carrega ao abrir Arcade.
- public/credits.txt reúne as licenças das fontes e dos efeitos do Taste Skill.

## Publicação

O site pode ser hospedado como arquivos estáticos na raiz do domínio. O endereço canônico e os metadados de compartilhamento em index.html apontam para https://willbiodev.cv/. A publicação e a configuração de DNS são independentes do build.
