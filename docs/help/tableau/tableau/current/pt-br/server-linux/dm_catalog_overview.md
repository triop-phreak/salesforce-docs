---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9cf9ba233f60594acbb44f48189e92ae2c667f31e8d7530f52a99eb5e1525cd3
title: Sobre o Tableau Catalog
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/dm_catalog_overview.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/dm_catalog_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 93c8af9404eb660a4e0af97f0e7d19b47f64ed03e156f773f510062c47208d05
description: Overview of Tableau Catalog for data discovery, lineage, and curation across your site.
products:
  - Tableau Data Management
---
[Pular para o conteúdo principal](#main-content)

# Sobre o Tableau Catalog

> [!WARNING]
> 
> A partir de 14 de outubro de 2025, o Data Cloud foi renomeado como Data 360. Durante essa transição, você pode ver referências a Data Cloud em nosso aplicativo e documentação. Embora o nome seja novo, a funcionalidade e o conteúdo permanecem inalterados.

Os dados estão aumentando em volume, formatos e importância, levando a ambientes mais complexos.Com o ritmo rápido da mudança dos dados, pode ser difícil acompanhar esses dados e como eles estão sendo usados em ambientes complexos.Ao mesmo tempo, mais usuários precisam acessar mais esses dados em mais lugares, e é difícil para os usuários encontrarem os dados certos.Em última análise, isso provoca uma falta de confiança nos dados porque as pessoas questionam se estão usando a fonte certa, ou se a fonte está atualizada.

O Tableau Catalog integra recursos como linhagem, análise de impacto, dicionário de dados, avisos de qualidade de dados e pesquisa aos seus aplicativos do Tableau, ajudando a solucionar esses problemas de forma diferente de um catálogo independente.Ele se concentra na TI e no usuário final para que todos que usam o Tableau Server ou o Tableau Cloud tenham mais confiança em e visibilidade nos dados, além de permitir mais capacidade de descoberta.O Tableau Catalog cria um catálogo fora do conteúdo do Tableau usado pela sua organização, permitindo uma funcionalidade abrangente, como o seguinte:

- **Análise de impacto e linhagem**.
    - Você pode ver as pastas de trabalho e outros conteúdos do Tableau que dependem de colunas ou campos específicos de tabelas ou fontes de dados que você gerencia.Quando precisar fazer alterações nos seus dados, você poderá notificar os autores do Tableau afetados por meio do e-mail.
    - Como autor de pasta de trabalho, você pode usar a linhagem para rastrear os campos dos quais a pasta de trabalho depende.
    - Como usuário, quando você usa uma visualização do Tableau, é possível ver de onde vieram os dados que foram usados para criar a exibição.
- **Curadoria e confiança**.Como um administrador de dados, é possível adicionar metadados úteis, como descrições e certificações, para que os usuários localizem os dados certos.Você pode definir os avisos de qualidade de dados, exibir detalhes de dados no painel Detalhes dos dados, certificar ativos e remover ativos do catálogo.
- **Descoberta de dados**.Na criação na Web do Tableau Desktop ou do Tableau, você pode usar o Tableau Catalog para pesquisar por bancos de dados, tabelas, fontes de dados e conexões virtuais para analisar no Tableau e se conectar a ele a partir dos resultados da pesquisa.

A partir de 2019.3, o Tableau Catalog está disponível como parte de Data Management para Tableau Server e Tableau Cloud.Quando a chave do produto está ativa e habilitada, os recursos de catálogo descritos acima são integrados ao produto que você está usando, para que possa trabalhar com os dados onde os encontrar.

## Como funciona o Tableau Catalog

O Tableau Catalog descobre e indexa todo o conteúdo em seu site (pastas de trabalho, fontes de dados, planilhas, conexões virtuais e fluxos) para coletar metadados sobre o conteúdo.Nos metadados, são identificados ativos externos (bancos de dados, tabelas e outros objetos).Conhecer as relações entre o conteúdo e os ativos externos permite que o Tableau exiba a linhagem do conteúdo e dos ativos externos.Além disso, o Tableau Catalog permite que os usuários se conectem a ativos externos usando o Tableau Server ou o Tableau Cloud.

Os usuários em seu site podem publicar ou excluir conteúdo, anexar avisos ou certificações de qualidade de dados ou fazer qualquer outra coisa que altere o conteúdo ou seus metadados no site, e o Tableau Catalog atualizará suas informações da forma apropriada.

Para obter informações sobre como você pode usar o Tableau Catalog para oferecer suporte à governança de dados em sua empresa, consulte [Governança no Tableau](https://help.tableau.com/current/blueprint/pt-br/bp_governance_in_tableau.htm) na Ajuda do Tableau Blueprint.

## Principais termos do Tableau Catalog

- Metadados - Informações sobre os dados.
- Conteúdo do Tableau - Conteúdo criado no Tableau, como pastas de trabalho, fontes de dados, conexões virtuais e fluxos.
- Ativos externos - Bancos de dados (incluindo arquivos de dados) e tabelas (incluindo objetos semelhantes a tabelas) usadas pelo conteúdo do Tableau, publicado no Tableau Server ou no Tableau Cloud.

## Licença do Tableau Catalog

O Tableau Catalog é licenciado por Data Management.Para obter informações sobre como o licenciamento do Data Management funciona, veja [Licença Data Management](https://help.tableau.com/current/server-linux/pt-br/dm_license.htm).

## Habilitar o Tableau Catalog

Depois que o Tableau Server ou o Tableau Cloud for licenciado com os recursos de Data Management, você poderá habilitar o Tableau Catalog executando uma das seguintes tarefas:

- **Para o Tableau Cloud**, nenhuma ação é necessária, a menos que tenha sido upgrade do seu site a partir do Standard.O Tableau Catalog é ativado por padrão, configurado para usar permissões derivadas e pronto para uso.Se foi feito upgrade do seu site fa partir do Standard, um administrador de site deve primeiro ativar o Catalog.Para obter mais informações, consulte [Ativar o Tableau Catalog](https://help.tableau.com/current/server-linux/pt-br/dm_catalog_enable.htm).Para obter mais informações sobre permissões derivadas, consulte o tópico [Permissões para metadados](https://help.tableau.com/current/server-linux/pt-br/dm_perms_assets.htm#perms).
- **No Tableau Server**, o administrador do servidor deve primeiro habilitar a API de metadados do Tableau usando o comando `tsm maintenance metadata-services`.Para obter mais informações, consulte [Ativar o Tableau Catalog](https://help.tableau.com/current/server-linux/pt-br/dm_catalog_enable.htm).
    
    Depois que a API de metadados estiver habilitada, o Tableau Catalog é ativado por padrão, configurado para usar permissões derivadas e pronto para uso.Para obter mais informações sobre permissões derivadas, consulte o tópico [Permissões para metadados](https://help.tableau.com/current/server-linux/pt-br/dm_perms_assets.htm#perms).

## Recursos e funcionalidades

Para saber mais sobre os recursos que podem ser utilizados com o Tableau Catalog, consulte os seguintes artigos da Ajuda:

### Descoberta de dados

- No painel Conectar no Tableau Desktop, em Pesquisar por dados, selecione Tableau Server para se [conectar aos dados usando o Tableau Server ou Tableau Cloud](https://help.tableau.com/current/pro/desktop/pt-br/examples_tableauserver.htm).Quando o Tableau Catalog está habilitado, além de pesquisar fontes de dados publicadas para se conectar, agora você pode pesquisar e conectar-se a bancos de dados, tabelas e objetos específicos usados​por fontes de dados e pastas de trabalho publicadas no Tableau Server ou no site do Tableau Cloud .
- A [Pesquisa](https://help.tableau.com/current/pro/desktop/pt-br/search.htm) é expandida para incluir resultados com base em colunas, bancos de dados, tabelas e outros objetos, quando o Tableau Catalog está habilitado.
- Se você cria na Web, além de fontes de dados publicadas, também pode se [conectar a bancos de dados e tabelas](https://help.tableau.com/current/pro/desktop/pt-br/getstarted_web_authoring.htm#tableau-catalog-users-create-workbooks-from-external-assets).
- Se você usar o Tableau Prep na Web, poderá [criar novos fluxos com base em ativos externos](https://help.tableau.com/current/prep/pt-br/prep_startflow.htm#start-a-new-flow), como bancos de dados e tabelas.
- Se você [conectar-se ao Salesforce Data Cloud](https://help.tableau.com/current/pro/desktop/pt-br/examples_data_cloud.htm), você verá suporte para objetos nativos do Data Cloud integrados ao Tableau Catalog.Objetos de Data Lake (DLOs), objetos de modelo de dados (DMOs) e informações calculadas aparecem distintos nas páginas de pesquisa, conexão e linhagem, o que torna mais simples descobri-los, conectá-los e reutilizá-los.

### Curadoria e confiança

- [Certifique seus ativos de dados](https://help.tableau.com/current/server/pt-br/datasource_certified.htm) para ajudar os usuários a encontrar dados confiáveis e recomendados.
- Defina os [avisos de qualidade de dados](https://help.tableau.com/current/server/pt-br/dm_dqw.htm) para alertar os usuários sobre problemas de qualidade de dados, como dados obsoletos ou preteridos.
- Adicionar [rótulos de sensibilidade](https://help.tableau.com/current/server/pt-br/dm_labels_sensitivity.htm) para alertar os usuários sobre dados que precisam ser tratados com cuidado.
- Adicionar [rótulos personalizados](https://help.tableau.com/current/server/pt-br/dm_labels_custom_categories.htm) para classificar os dados de maneira que atendam às necessidades da sua organização
- [Gerenciar rótulos de dados](https://help.tableau.com/current/server/pt-br/dm_labels_manage.htm) para estender os nomes e categorias dos rótulos disponíveis aos usuários.
- Categorize itens no Tableau Server e no Tableau Cloud usando [marcas](https://help.tableau.com/current/pro/desktop/pt-br/tags.htm) para ajudar os usuários a filtrar ativos externos.
- Entenda melhor as visualizações publicadas usando a guia [Detalhes de dados](https://help.tableau.com/current/pro/desktop/pt-br/data_explore_analyze_interact.htm#use-data-details-to-see-visualization-information) para ver informações sobre os dados usados.
- [Adicione descrições](https://help.tableau.com/current/pro/desktop/pt-br/qs_content_page.htm#add-or-edit-descriptions) a bancos de dados, tabelas e colunas para ajudar os usuários a localizarem os dados que estão procurando.

### Linhagem e análise de impacto

- Use a [linhagem](https://help.tableau.com/current/server/pt-br/dm_lineage.htm) para rastrear a origem dos seus dados e analisar o impacto das alterações nos dados e identificar quais usuários podem ser afetados.
- [Envie e-mail para proprietários](https://help.tableau.com/current/server/pt-br/dm_lineage.htm#email) de uma pasta de trabalho, uma fonte de dados ou um fluxo sobre atualizações relacionadas aos dados.Faça o mesmo com contatos de banco de dados, tabelas ou objetos.

### Recursos do desenvolvedor

Você pode usar métodos de metadados na REST API do Tableau para atualizar de forma programática determinados metadados.Para obter mais informações sobre métodos de metadados, consulte [Métodos de metadados](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_metadata.htm) na REST API do Tableau Server.

Além da REST API, é possível usar a [API de metadados do Tableau](https://help.tableau.com/current/api/metadata_api/pt-br/index.html) para consultar de forma programática os metadados do conteúdo publicado no Tableau Cloud ou no Tableau Server.A API de metadados é rápida e flexível, além de ser a melhor quando você está procurando informações específicas sobre a relação entre os metadados e suas estruturas.Explorar e testar consultas em relação à API de Metadados usando uma ferramenta interativa no navegador chamada [GraphiQL](https://help.tableau.com/current/api/metadata_api/en-us/docs/meta_api_start.html#explore-the-metadata-api-schema-using-graphiql).

(Observação: o Tableau Cloud requer Data Management para acessar a API de metadados e o GraphiQL, mas o Tableau Server não.Esse requisito começou com o Tableau Cloud em outubro de 2026.Se você estava usando a API de metadados sem Data Management naquele momento, pode continuar fazendo isso até junho de 2027.)