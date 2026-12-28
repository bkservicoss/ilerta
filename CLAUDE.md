# iLerta (site) — instruções para o Claude

Site institucional do **iLerta** ("Seu alerta inteligente."): busca por cidade, mapa do Brasil com zoom (estados e municípios onde o iLerta atua) e faixa com as logos das lojas parceiras. HTML, CSS e JS puros, sem dependências, hospedado no GitHub Pages (branch `main`, raiz). O app, o banco e o painel ERP ficam no repositório `ilerta-app`. Desenvolvido e mantido pela **BK Serviços & Sistemas**. O `README.md` é a documentação completa.

## Como o dono trabalha
- **Não instala nada no computador.** Tudo roda na nuvem (GitHub, Pages, Supabase).
- Fala português do Brasil. Textos do site, README e commits em português.
- Este site **não entra no BK Serviços HUB** (decisão do dono). Não sugerir nem adicionar em `links_padrao.json`.

## Mapa
- `index.html` página única. `assets/estilo.css` e `assets/app.js` (mapa, busca, logos).
- `cobertura.json` onde o iLerta atua: estados por sigla e municípios por código IBGE. Hoje só ES (Serra `3205002` e Vitória `3205309`). É o único arquivo a editar para abrir uma cidade nova no mapa.
- `assets/brasil-estados.json` e `assets/es-municipios.json` contornos simplificados da malha do IBGE (coordenadas projetadas, não são lat/long). Município de outro estado exige gerar o arquivo dele no mesmo formato.

## Logos dos parceiros
- A faixa lê a função pública `site_partner_logos()` do Supabase (migração 046 do `ilerta-app`), que devolve só nome e caminho da logo. Todo Parceiro novo cadastrado no ERP aparece sozinho; o ERP liga/desliga em Parceiros > Dados > "Logo no site".
- Nunca expor outro dado do Parceiro ou de Cliente no site. O site é público.
- A chave usada no site é a **publicável** (pública por desenho). Nunca colocar `service_role`, chaves de Firebase, tokens ou senhas no repositório.

## Identidade visual
- Seguir o guia de marca do iLerta (`identidade/GUIA_DE_MARCA.md` no `ilerta-app`). Laranja `#FF6900`, laranja avermelhado `#E83B16`, vermelho `#991B26`, grafite `#292329`. Wordmark sempre "iLerta"; slogan "Seu alerta inteligente."
- Rodapé: "Criado por Italo Leandro · BK Serviços & Sistemas".
- Não inventar números, depoimentos nem clientes.

## Padrões da BK
- **Link para a BK:** a barra superior leva **"BK Serviços ↗"** para `https://bkservicoss.com.br/`, em nova aba, no computador e no celular. Não remover.
- **Link de divulgação para WhatsApp:** tags `og:`/`twitter:` no `index.html` e imagem `assets/og-ilerta.jpg` (1200 × 630). A rotina `.github/workflows/divulgacao.yml` grava o que for salvo na Área da Equipe (módulo `ilerta`), depois da migração `014` do `bkservicoss.github.io`.

## README
- Manter o padrão BK (logo, selos, Sumário, tabelas, pendências com `- [ ]`, rodapé da BK). Atualizar a cada mudança no repositório.

## Publicação
- Push na `main` publica o site. Testar antes com Playwright (página local) quando mexer no mapa.

## Supabase
- Só existem **duas bases**: BK Serviços (tudo da BK, inclusive o iLerta) e CFT. Uma nunca lê a outra. Não criar projeto novo por sistema.
