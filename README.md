MRG Caixas Térmicas — Site informativo estático

Este é um site estático simples preparado para apresentar a empresa M.r.g. Caixas Termicas LTDA, com informações de produtos, usos e um formulário de captação de leads que salva no localStorage e permite descarregar CSV.

Como testar localmente:

1. Abra `index.html` no browser (duplo clique) ou rode um servidor local. No PowerShell você pode usar:

   python -m http.server 8000

2. Preencha o formulário na secção "Peça uma proposta". Leads ficam guardados no localStorage do browser.
3. Clique em "Descarregar leads (CSV)" para transferir os leads guardados.

Próximos passos recomendados:

- Adicionar Google Analytics / Matomo.
- Integrar envio de leads para backend (via API) ou para serviços como Zapier/Make.
- Hospedar em GitHub Pages ou Netlify.

Sobre a empresa:

Há mais de 15 anos no mercado, a M.r.g. Caixas Térmicas é uma empresa de São José do Rio Preto (SP) com forte tradição e atuação local. Produzimos soluções em inox com foco em durabilidade, higiene e personalização, atendendo clientes desde pequenos estabelecimentos até grandes indústrias.

Informações da empresa retiradas dos ficheiros do projecto (dados.md / production.md).

Deploy & SEO rápido

- Para publicar no GitHub Pages: crie um repositório `mrgcaixastermicas`, envie estes ficheiros e ative GitHub Pages nas configurações (branch `main` / pasta `/`).
- Para Netlify: arraste a pasta para Netlify Drop ou conecte o repositório. Netlify detecta sites estáticos automaticamente.
- O arquivo `sitemap.xml` está incluído para indexação básica.

Galeria de produtos

Incluí imagens placeholder em `images/` (SVG). Substitua por fotos reais mantendo os nomes `prod1.svg`, `prod2.svg`, `prod3.svg` ou atualize `index.html`.