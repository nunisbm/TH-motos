# TH Motos Elétricas: catálogo digital

Site no ar: **https://thmotoseletricas.netlify.app** (projeto `thmotoseletricas` na Netlify)

É um catálogo de uma página só, sem framework e sem dependências. Cada moto tem foto no padrão da marca, os números principais, o preço e o botão que abre o WhatsApp da loja com o modelo já escrito na mensagem.

Ele é leve: uns 113 KB na primeira carga e nota 100 no Lighthouse (celular), medido em dez/2026.

## Estrutura

```
site/                     o que vai pro ar (pasta publicada)
  index.html              GERADO pelo build, não editar na mão
  data.js                 produtos (nome, preço, ficha técnica), WhatsApp, lojas, categorias
  assets/img/             fotos em AVIF + WebP, em vários tamanhos
  assets/fonts/           Montserrat (só os pesos e letras usados)
  assets/logo-th.svg      logo
  og.jpg                  imagem da prévia quando o link é compartilhado
src/index.template.html   visual da página (HTML, CSS e JS); o build preenche os cards
tools/
  build.mjs               gera site/index.html (node tools/build.mjs)
  recortar.py             tira o fundo da foto de uma moto nova
  render_photos.py        monta a foto no padrão da marca (fundo escuro, nome ao fundo, logo)
  make_variants.py        gera os tamanhos AVIF/WebP que o site usa
  photo-words.json        palavra grande do fundo de cada foto
assets-src/
  recortes/               motos sem fundo (matéria-prima das fotos)
  fotos-padronizadas/     fotos 1200x960 no padrão da marca (servem pra Instagram também)
  marca/                  logo em SVG (versão para fundo escuro e claro) e favicon
netlify.toml              diz pra Netlify rodar o build e publicar a pasta site/
```

## Mudar preço, texto ou ficha técnica

1. Edite `site/data.js`.
2. Rode `node tools/build.mjs` (ou `npm run build`). Precisa de Node 18 ou mais novo.
3. Publique (veja **Deploy**).

Para mudar o visual (cores, layout, textos fixos, JavaScript), edite `src/index.template.html` e rode o build. O `site/index.html` é sempre sobrescrito pelo build.

## Ordem dos modelos (não é aleatória)

A página segue a ordem das categorias e, dentro de cada uma, a ordem em que os modelos aparecem no `data.js`.

Em Scooters, a mais cara (**Sport X**, R$ 12.900) vem primeiro, como âncora de preço. Logo abaixo vem a **Stake** (R$ 10.500, selo "Top custo-benefício"), que é top e mais em conta. Depois o preço vai caindo. Ao incluir ou mudar modelos, mantenha essa lógica.

## Adicionar uma moto nova

```
pip install -r tools/requirements.txt
python -m playwright install chromium

python tools/recortar.py foto.jpg id-da-moto       # 1. recorte sem fundo -> assets-src/recortes/
#    2. coloque o id e a palavra do fundo em tools/photo-words.json
python tools/render_photos.py id-da-moto           # 3. foto no padrão -> assets-src/fotos-padronizadas/
python tools/make_variants.py id-da-moto           # 4. tamanhos do site -> site/assets/img/
#    5. adicione a moto em site/data.js e rode: node tools/build.mjs
```

Fotos com fundo branco saem limpas no recorte. Fotos com cenário (rua, parede com letreiro) podem precisar de retoque manual no recorte antes do passo 3.

## WhatsApp e links diretos

- O número fica em `site/data.js` (`whatsapp: "554720337872"`, que é o (47) 2033-7872 do cartão).
- Cada modelo tem link próprio: `https://thmotoseletricas.netlify.app/#stake` abre direto a ficha da Stake (o final é o `id` do `data.js`). Serve pra mandar pro cliente.

## Leveza: o que não pode quebrar

- Os cards já vêm prontos no HTML. O JavaScript só cuida das abas, da ficha técnica e do botão de compartilhar.
- As fotos são AVIF com `srcset`. Só as duas primeiras carregam de cara, o resto usa `loading="lazy"`.
- A moto grande do topo só baixa no computador (`<picture>` com `media`).
- As fontes são recortadas (só letras latinas e os pesos usados). Nada de Google Fonts.
- Não tem nenhum script de terceiros.
- Os cards usam `content-visibility: auto`.

Medição (Lighthouse mobile): nota 100, ~113 KB na primeira carga, primeira moto na tela em 1,4 s. Rolando o catálogo inteiro, fica em torno de 0,5 MB.

## Deploy

O projeto já existe na Netlify (`thmotoseletricas`, conta do Arthur). Dá pra publicar de dois jeitos:

- **Conectando este repositório ao projeto na Netlify** (deploy automático a cada push). O `netlify.toml` já roda `node tools/build.mjs` e publica `site/`.
- **Pela CLI**, na raiz do repositório: `npx netlify-cli link` (uma vez) e depois `npx netlify-cli deploy --build --prod`.

O link público está aberto pra qualquer pessoa. Só as versões de teste (deploy previews) pedem login da equipe na Netlify.

## Pendências

- **Endereço da loja São João:** o cartão diz Rua Heitor Liberato, **1810** – Sala 1, e o PDF diz **1081**. O site usa o do cartão. Falta confirmar com a loja.
- **Zetex e Kasper Veloster** aparecem só no banner do PDF, sem preço nem ficha, então não estão no catálogo.
- **Domínio próprio:** quando tiver, troque `thmotoseletricas.netlify.app` pelo domínio novo em `og:url` e `og:image`, no topo de `src/index.template.html`, e rode o build.
