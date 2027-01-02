---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0098ee3eccee2163fef4604d20c3444ca97bc9eb68c1a1b037e5fe4487fae6de
title: Licença Data Management
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/dm_license.md
canonical_url: https://help.tableau.com/current/online/pt-br/dm_license.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c1afbcbaea73c8b141ef2bc3bd372cceb80ba4fe7abb7879fa64383fef0d1d52
description: Understand Data Management licensing, including Catalog, Prep Conductor, and virtual connections.
products:
  - Tableau Data Management
---
[Pular para o conteúdo principal](#main-content)

# Licença Data Management

**Importante:** a partir de 16 de setembro de 2024, o Dados Management não estará mais disponível como uma opção complementar independente. Os recursos do Data Management só estarão disponíveis se você o adquiriu anteriormente ou se você comprar determinadas edições de licença: Tableau Enterprise, Tableau Cloud+ ou Tableau+ Bundle (disponível para Tableau Cloud) ou Tableau Enterprise ou Tableau Server+ (disponível para Tableau Server).

A Data Management inclui Tableau Catalog, Tableau Prep Conductor, conexões virtuais e políticas de dados.Está incluído nas seguintes edições.

- **Tableau Server:** Enterprise, Server+
- **Tableau Cloud:** Enterprise, Cloud+, Tableau+ Bundle

Entre em contato com o gerente da conta (ou vá até a página de [preços](https://www.tableau.com/pt-br/pricing/teams-orgs) do Tableau) para obter mais informações.

## Tableau Prep Conductor

Ao adquirir licenças Enterprise, Cloud+ ou Tableau+ Bundle, o Prep Conductor é ativado automaticamente no seu site do Tableau Cloud.Para obter mais informações, consulte [Habilitar o Tableau Prep Conductor no seu site do Tableau Cloud](https://help.tableau.com/current/online/pt-br/prep_conductor_configure_online.htm).

- Pelo menos um bloco de recursos é necessário para usar o Tableau Prep Conductor no Tableau Cloud.Para saber mais sobre blocos de recursos, consulte [Blocos de recursos](https://help.tableau.com/current/online/pt-br/to_resource_blocks.htm).
- Quando Data Management está ativo e habilitado, é possível agendar fluxos no Tableau Server ou Tableau Cloud e monitorar fluxos.
- Quando Data Management for removido ou desativado, ou se a licença do Data Management expirar, a capacidade de agendar fluxos será desabilitada.
- Se a licença do Tableau Server ou do Tableau Cloud ainda estiver ativa e válida, você poderá baixar os fluxos usando a API REST do Tableau Server.Para obter mais informações, consulte [Métodos de fluxo](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_flow.htm).

## Tableau Catalog

Ao adquirir licenças Enterprise, Cloud+ ou Tableau+ Bundle, o Catalog é habilitado automaticamente.Se foi feito upgrade do seu site a partir do Standard, um administrador de site deve ativar o Catalog uma vez.Para obter mais informações, consulte [Ativar o Tableau Catalog](https://help.tableau.com/current/online/pt-br/dm_catalog_enable.htm).

Quando Data Management está ativo e habilitado, é possível usar o Tableau Catalog para descobrir dados, limpar ativos de dados, realizar análises de impacto e rastrear a linhagem dos dados usados no conteúdo do Tableau.

Quando a Data Management é removida, desativada ou a licença expira, as informações específicas do Catalog são excluídas e o acesso à API de metadados é removido.

## Conexões virtuais e políticas de dados

Ao adquirir licenças Enterprise, Cloud+ ou Tableau+ Bundle, as conexões virtuais e as políticas de dados são ativadas automaticamente no seu site do Tableau Cloud.

- Quando Data Management estiver ativa e habilitada, você pode usar conexões virtuais para criar recursos compartilháveis que fornecem um ponto de acesso central aos dados.Você também pode criar políticas de dados que permitem filtrar dados para usuários usando segurança centralizada em nível de linha.
- Quando Data Management é removida, desativada ou a licença expira, as informações permanecem no servidor, mas não são acessíveis.
- Quando Data Management é reativada, as informações são restauradas no servidor e ficam acessíveis.

## Outros artigos nesta seção