# Para Lanna Maithe — Livro digital

Livro interativo feito em HTML, CSS e JavaScript.

## Publicar no GitHub Pages

1. Entre em https://github.com/ e crie um repositório novo (por exemplo, `livro-lanna`).
2. Extraia o ZIP no computador.
3. Abra o repositório no GitHub e escolha **Add file → Upload files**.
4. Envie o conteúdo desta pasta, incluindo `index.html`, `css/`, `js/`, `fotos/`, `assets/` e `.nojekyll`.
   - Importante: `index.html` deve ficar na raiz do repositório, não dentro de outra pasta `livro-lanna`.
5. Clique em **Commit changes**.
6. Abra **Settings → Pages**.
7. Em **Build and deployment**, selecione **Deploy from a branch**.
8. Em **Branch**, escolha `main` e a pasta `/ (root)`. Clique em **Save**.
9. Aguarde a publicação. O GitHub mostrará o endereço do site na própria seção **Pages**.

Se o repositório se chamar `livro-lanna`, o endereço normalmente será:
`https://SEU-USUARIO.github.io/livro-lanna/`

Substitua `SEU-USUARIO` pelo seu nome de usuário do GitHub. O endereço só ficará ativo depois que o Pages concluir a publicação.

## Atualizar o livro

Quando fizer alterações, envie novamente os arquivos modificados para o mesmo caminho no repositório e confirme o commit. Aguarde alguns minutos e atualize a página publicada. Se não aparecer, faça uma atualização forçada do navegador.

## Abrir localmente

Extraia a pasta e abra `index.html` em um navegador atualizado. Para testar como um site local, também é possível iniciar um servidor simples na pasta do projeto:
`python -m http.server 8000`
e abrir `http://localhost:8000`.

## Estrutura

- `index.html` — páginas e conteúdo do livro.
- `css/style.css` — visual retrô e responsividade.
- `js/script.js` — brincadeira, navegação, gestos e áudio.
- `fotos/` — fotografias.
- `assets/` — trilhas sonoras.
- `.nojekyll` — evita processamento desnecessário do Jekyll pelo GitHub Pages.

## Áudio e direitos

As faixas foram incluídas conforme os arquivos fornecidos. O navegador pode exigir interação para iniciar o áudio. Publique o site apenas se você tiver autorização para disponibilizar publicamente as músicas e fotografias; o GitHub Pages torna os arquivos acessíveis pela internet.
