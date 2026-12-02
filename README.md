# Site do Núcleo de Otorrino BH

Site estático (HTML, CSS e JavaScript, sem dependências), pronto para o GitHub Pages.

## Estrutura

- `index.html`: página principal
- `edital-especializacao-2027.html`: edital da Especialização 2027 a 2029, com formulário de inscrição para impressão
- `css/estilo.css`: visual
- `js/site.js`: aviso de "aberto agora", menu do celular, abas de missão/visão/valores, impressão do edital e traçado do Laboratório do Sono
- `assets/logo/`: logo vetorizada (símbolo, horizontal e vertical, nas versões oficial, negativa e azul)
- `assets/fontes/`: fontes Literata e Montserrat (licença OFL, uso livre)

## Publicar no GitHub Pages

1. No GitHub, clique em **New repository**. Dê um nome (por exemplo `site-nucleo`) e deixe como **Public**.
2. Na página do repositório, clique em **Add file > Upload files** e arraste todo o conteúdo desta pasta (os arquivos e as pastas `css`, `js` e `assets`, não a pasta de fora). Clique em **Commit changes**.
3. Vá em **Settings > Pages**. Em **Source**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`, e salve.
4. Em um ou dois minutos o site fica no ar em `https://SEU-USUARIO.github.io/site-nucleo/`.

## Usar o domínio próprio

1. Em **Settings > Pages > Custom domain**, digite o domínio (por exemplo `www.nucleodeotorrinobh.com.br`) e salve. O GitHub cria um arquivo `CNAME`.
2. No Registro.br, em **DNS** do domínio, crie um registro **CNAME** com nome `www` apontando para `SEU-USUARIO.github.io`.
3. Para o domínio sem `www`, crie quatro registros **A** apontando para `185.199.108.153`, `185.199.109.153`, `185.199.110.153` e `185.199.111.153`.
4. Depois que o DNS propagar, marque **Enforce HTTPS**.

Atenção: o domínio `nucleodeotorrinobh.com.br` hoje aponta para o site do Wix. Trocar o DNS tira o site antigo do ar.

## Antes de publicar

- Preencher o número de registro do Núcleo no CRM-MG no rodapé das duas páginas (procure por `registro-crm`). É exigido pela Resolução CFM nº 2.336/2023, art. 5º.
