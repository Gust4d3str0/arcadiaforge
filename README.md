# ArcadiaForge

ArcadiaForge e uma ferramenta local em Flask para criar tokens circulares de VTT e cards de RPG com exportacao em PNG e PDF para impressao.

A essência do RPG é deixar sua marca em histórias, personagens e NPCs inesquecíveis. No ArcadiaForge, você cria tokens e cards do seu jeito.

## Recursos

- Token Maker com upload e drag/drop de imagem, arraste, scroll para zoom, rotacao por slider ou alca visual, flip, filtros e exportacao PNG 1024x1024 com alpha transparente.
- Bordas de token com modo sem borda, presets fina/normal/grande, bordas premium em camadas e borda customizada por imagem recortada em formato de anel.
- A borda por imagem aceita PNG, JPG/JPEG e WEBP, com controles de espessura, escala, posição, rotação, opacidade, filtros, encaixe e exportação 1x/2x/4x.
- Editor estilo Canva com selecao no canvas, alcas de redimensionar/girar, botao de excluir, duplicar, camadas com mostrar/esconder, bloquear, excluir e duplicar.
- Atalhos: Delete/Backspace remove, Ctrl+C copia, Ctrl+V cola, Ctrl+Z desfaz, Ctrl+Y refaz, setas movem e Shift+setas movem rapido.
- Card Maker com frente e verso, card novo limpo, botão separado para exemplos, templates de NPC/criatura e cartas de habilidade.
- Cards focados em número livre e escudo/CA, sem PV, PM, atributos ou outros status automáticos.
- Campos do card clicaveis como camadas: número, escudo/CA, nome, tipo/subtítulo, ação, descrição, aprimoramentos, tags, imagem, fundo, moldura, textos, stickers, formas e imagens extras.
- Templates visuais de RPG para aventureiro, guerreiro, mago, necromante, lendário, Call of Cthulhu, Tormenta 20, boss sombrio, celestial, tecnológico/vibranium e habilidades.
- Verso de card com layouts para texto livre, lista de habilidades, habilidade detalhada, duas colunas e pergaminho, com autoajuste de texto e aviso de excesso.
- Exportação de frente/verso em PNG com escala 1x, 2x ou 4x pelo navegador.
- Sessão temporária: projetos não são salvos automaticamente. Use exportação/importação JSON para guardar o trabalho.
- Sem login e sem banco de dados.

## Como rodar

### Desenvolvimento local com Flask

```bash
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

Abra:

```txt
http://localhost:5000
```

Para ativar o modo de depuracao durante o desenvolvimento:

```powershell
$env:FLASK_DEBUG="1"
python app.py
```

### Build estático para Cloudflare Pages

Cloudflare Pages não executa Flask tradicional. Para produção gratuita, gere a versão estática:

```bash
python scripts/build_static.py
```

O build cria a pasta `dist/` com:

- `index.html`
- `static/`
- `robots.txt`
- `sitemap.xml`
- `favicon.svg`
- `arcadiaforge-social-preview.svg`
- `_headers`
- `_redirects`

Variável recomendada:

```env
SITE_URL=https://arcadiaforge.pages.dev
```

No Cloudflare Pages:

1. Suba o projeto no GitHub.
2. Entre no Cloudflare Dashboard.
3. Acesse Workers & Pages.
4. Clique em Create application.
5. Escolha Pages.
6. Conecte ao Git.
7. Selecione o repositório.
8. Use Build command: `python scripts/build_static.py`
9. Use Build output directory: `dist`
10. Configure `SITE_URL=https://arcadiaforge.pages.dev` ou seu domínio real.
11. Faça o deploy.
12. Teste a URL publicada, `/robots.txt` e `/sitemap.xml`.

Se o ambiente de build do Cloudflare não tiver Python disponível, gere `dist/` localmente e publique essa pasta, ou converta o script de build para Node mantendo a mesma saída.

Na versão estática, exportações PNG e import/export JSON rodam no navegador. A folha de impressão abre uma página A4 client-side com `window.print()`, permitindo salvar como PDF pelo diálogo do navegador. O botão GIF exporta o token atual como PNG estático na versão sem backend; GIF real continua dependendo de backend/local Flask ou de um encoder client-side futuro.

Para produção, mantenha debug desligado e configure variáveis de ambiente:

```env
FLASK_ENV=production
FLASK_DEBUG=0
SECRET_KEY=change-this-in-production
MAX_CONTENT_LENGTH=8388608
SITE_URL=https://seu-dominio-aqui.com
RATE_LIMIT_ENABLED=true
```

## Testes

A suite usa apenas `unittest`, Flask e Pillow, sem dependencias extras:

```bash
python -m unittest discover -s tests -v
```

Ela valida uploads, formatos e dimensoes das exportacoes, respostas para imagens
invalidas, headers de seguranca, rate limiting e a geracao do PDF.

## Segurança

ArcadiaForge foi pensado para publicação pública simples: não há login, banco de dados ou área administrativa. Os projetos ficam somente na sessão do navegador, e a persistência manual é feita por exportação/importação JSON.

Proteções aplicadas no app:

- Upload persistente desativado: `/upload` valida imagem, mas não salva arquivos de usuário no servidor.
- Formatos aceitos para upload: PNG, JPG/JPEG e WEBP. SVG, GIF animado, TXT, PDF e arquivos falsos são rejeitados.
- Limites de payload, base64, dimensões de imagem e quantidade de cards em PDF.
- Rate limiting em memória para página inicial, upload e rotas de exportação.
- Validação de `Content-Type` e origem em rotas POST para reduzir abuso cross-site.
- Headers de segurança: CSP, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Cross-Origin-Resource-Policy` e `Permissions-Policy`.
- Exportações são processadas em memória e retornam `Cache-Control: no-store`.
- Importação JSON no frontend limita tamanho, remove chaves perigosas como `__proto__`, ignora propriedades inesperadas e limita strings/camadas/cards.
- Textos de cards/tokens são renderizados como texto ou escapados, nunca executados como HTML.
- Erros retornam mensagens amigáveis, sem stack trace ou caminhos locais.

Limitações importantes:

- O rate limit em memória é uma proteção básica. Em produção com múltiplos workers, use Redis, CDN, WAF ou rate limit da plataforma.
- DDoS volumétrico e bots distribuídos dependem de proteção externa, como Cloudflare, CDN/WAF ou provedor de hospedagem com mitigação.
- Use HTTPS no deploy público.
- Configure `SECRET_KEY` por variável de ambiente. Não use o valor de desenvolvimento em produção.
- Não rode com `FLASK_DEBUG=1` em produção.
- Quando Google AdSense for adicionado, a CSP precisará permitir apenas os domínios oficiais necessários do Google Ads.

## SEO e publicação

Antes de publicar em domínio real:

- Configure `SITE_URL` com a URL final, por exemplo `https://arcadiaforge.com`.
- Confira se `<link rel="canonical">`, Open Graph, Twitter Card, `robots.txt` e `sitemap.xml` apontam para o domínio correto.
- Cadastre o domínio no Google Search Console.
- Envie o sitemap em `/sitemap.xml`.
- Revise title, meta description e textos visíveis após qualquer mudança grande no editor.
- Mantenha a página abrindo direto no editor; as seções Sobre, Como usar e FAQ ficam abaixo da ferramenta para indexação e clareza.
- Ao adicionar AdSense, atualize a CSP para permitir somente os domínios oficiais necessários.
- Depois do deploy, teste compartilhamento social e indexação com as ferramentas do Google e validadores Open Graph.

## Rotas

- `/` abre a interface principal.
- `/upload` valida uploads de PNG, JPG, JPEG e WEBP sem salvar arquivo permanente.
- `/token/export` exporta token PNG.
- `/token/export-gif` exporta uma versao GIF basica do token atual.
- `/card/export-front` exporta a frente do card.
- `/card/export-back` exporta o verso do card.
- `/card/export-print` gera PDF A4 para impressao com 2, 4, 6 ou 9 cards por pagina.

Uploads tem o conteudo validado e não são salvos. A impressao aceita ate 36
cards por PDF para manter o consumo de memoria previsivel. Rotas pesadas usam
limites de tamanho, origem, `Content-Type` e frequência para reduzir abuso em
nível de aplicação.
