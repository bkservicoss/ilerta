<p align="center">
  <img src="assets/logo_ilerta.png" alt="iLerta" width="280">
</p>

<h1 align="center">iLerta | Site</h1>

<p align="center">
  <strong>Seu alerta inteligente.</strong><br>
  Site institucional do iLerta: mapa de onde já atuamos e logos das lojas parceiras.
</p>

<p align="center">
  <img alt="Estado" src="https://img.shields.io/badge/estado-rascunho-FF6900">
  <img alt="Tecnologia" src="https://img.shields.io/badge/HTML%20%2B%20CSS-sem%20depend%C3%AAncias-E83B16">
  <img alt="Hospedagem" src="https://img.shields.io/badge/hospedagem-GitHub%20Pages-292329">
  <img alt="Uso" src="https://img.shields.io/badge/uso-privado-292329">
</p>

---

## Sumário

1. [Visão geral](#visão-geral)
2. [Estrutura do repositório](#estrutura-do-repositório)
3. [Publicação](#publicação)
4. [Pendências](#pendências)

## Visão geral

| Item | Situação |
|---|---|
| Página | `index.html`: busca por cidade, mapa do Brasil com zoom, faixa de lojas parceiras, "Como funciona" e área do lojista. Responsiva e com modo escuro |
| Mapa | Estados em vermelho onde o iLerta atua; ao aproximar, aparecem os municípios (hoje só **Espírito Santo**, com **Serra** e **Vitória**) |
| Lojas parceiras | A faixa de logos lê do banco; todo Parceiro novo cadastrado na Área da Equipe (ERP) aparece sozinho, se tiver logo e plano vigente |
| HUB | Decidido: o site **não** entra no BK Serviços HUB |
| Autoria | Criado por Italo Leandro (BK Serviços & Sistemas) |
| Identidade | Cores e logo do [guia de marca do iLerta](https://github.com/bkservicoss/ilerta-app/blob/main/identidade/GUIA_DE_MARCA.md) |
| Aplicativo, banco e painel ERP | Ficam no repositório `ilerta-app` |

## Estrutura do repositório

```
ilerta/
├── CLAUDE.md             instruções para o Claude
├── index.html            página
├── cobertura.json        estados e municípios (código IBGE) onde o iLerta atua
├── assets/
│   ├── estilo.css
│   ├── app.js            mapa, busca e logos
│   ├── brasil-estados.json     contornos simplificados (malha IBGE)
│   ├── es-municipios.json      municípios do ES
│   ├── og-ilerta.jpg           prévia do link, 1200 × 630
│   └── logo_ilerta.png
├── .github/
│   ├── divulgacao.py           cópia do script da Prévia do WhatsApp
│   └── workflows/divulgacao.yml   rotina a cada 30 min
├── .nojekyll
└── README.md
```

## Como atualizar a cobertura e as logos

- **Nova cidade ou estado:** edite `cobertura.json` (estado pela sigla; município pelo código IBGE, por exemplo Serra `3205002`, Vitória `3205309`). Para municípios de outro estado, é preciso acrescentar o arquivo de municípios dele em `assets/`.
- **Logos:** vêm da função pública `site_partner_logos()` (migração 046 do `ilerta-app`), que entrega só nome e logo. No ERP, em Parceiros > Dados, "Logo no site" liga ou desliga cada loja. Parceiros que já existiam antes da migração começam ocultos.
- A chave do Supabase usada pelo site é a **publicável** (pública por desenho); a proteção está nas regras do banco.

## Padrões da BK

| Padrão | Como está |
|---|---|
| Barra superior | Link **BK Serviços ↗**, no computador e no celular |
| Prévia do WhatsApp | Tags `og:`/`twitter:` no `index.html`; edição pela Área da Equipe da BK pendente (migração `014` do `bkservicoss.github.io`) |

## Publicação

O site é servido pelo **GitHub Pages** a partir da branch `main` (raiz). Nada precisa ser instalado no computador: edite pelo GitHub ou peça ao Claude.

## Pendências

- [x] Migração 046 aplicada; o site lê o projeto BK Serviços & Sistemas
- [ ] Ligar no ERP (Parceiros > Dados > "Logo no site") as logos que devem aparecer
- [ ] Definir o domínio próprio (e configurar o DNS e o arquivo `CNAME`)
- [ ] Link de download do app, contato e textos finais
- [ ] Termos de Uso e Política de Privacidade (ver `ilerta-app/docs/juridico`)

---

<p align="center"><sub>Projeto privado · BK Serviços, Produção &amp; Comunicação</sub></p>

> Dezembro/2026: o site avisa, em faixa no topo, na seção de lojistas e no rodapé, que o iLerta está em desenvolvimento.
