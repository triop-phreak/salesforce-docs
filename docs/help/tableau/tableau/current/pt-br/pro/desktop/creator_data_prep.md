---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 71f5f6b6126fc0148406f44644bc5fbb39ceb71b918d1b3e0eeb7a94544fd332
title: "Creators: preparar dados na Web"
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/creator_data_prep.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/creator_data_prep.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2acd9611fd3bee668f8388a5b987a47efb9e4dd6054a168e9070f4e5bf237c60
description: As a Creator, prepare data on the web using the Data Source page in Tableau Cloud or Server.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Preparar dados na Web

Após conectar-se aos dados no Tableau Cloud ou no Tableau Server, use a página Fonte de dados para configurar sua fonte de dados e preparar os dados para análise.Para criar uma exibição ou fazer análises no Tableau e para comunicar as informações certas às pessoas certas, é essencial ter dados formatados compatíveis com o Tableau.

Este artigo descreve como preparar seus dados no navegador com o Tableau Cloud ou o Tableau Server.Embora o Tableau seja compatível com muitas das mesmas funcionalidades de preparação de dados para análise no navegador, como o Tableau Desktop, para saber as diferenças específicas entre os dois, consulte [Comparação de recursos de criação na Web e do Tableau Desktop](https://help.tableau.com/current/pro/desktop/pt-br/server_desktop_web_edit_differences.htm).

**Observação sobre como manter dados atualizados**: se você se conectar a um **arquivo simples** publicado (Excel ou de texto), esses dados não serão atualizados, mesmo que sejam modificados.Se os dados estiverem em um **servidor local** e forem publicados na Web por meio do Tableau Desktop, eles serão renderizado como uma extração e não serão atualizados.Se você precisar manter os dados publicados por meio do Tableau Desktop atualizados na Web, poderá usar o Tableau Bridge.Para saber mais sobre esses requisitos, consulte [Manter dados atualizados](https://help.tableau.com/current/online/pt-br/to_keep_data_fresh.htm) e [Usar o Bridge para manter os dados atualizados](https://help.tableau.com/current/pro/desktop/pt-br/qs_refresh_local_data.htm)

## Navegar na página Fonte de dados

![O painel de fonte de dados no Tableau Cloud.](/tableau/current/pt-br/pro/desktop/pt-br/Img/online_datasource.png)

Existem quatro partes da página de fonte de dados: 

### A: painel esquerdo

Exibe detalhes sobre sua conexão de dados.Por exemplo, para dados baseados no Excel, o painel esquerdo mostra o nome da pasta de trabalho do Excel e as planilhas contidas nela.Para bancos de dados, o painel esquerdo exibe o servidor, o banco de dados ou o esquema e as tabelas no banco de dados.

### B: tela

Quando conectado à maioria dos dados relacionais e baseados em arquivos, você pode arrastar uma ou mais tabelas até a área do canvas para uni-las para análise.

No canvas, também é possível unir tabelas da mesma ou de várias fontes de dados

### C: grade de dados

É possível usar a grade de dados para analisar ou renomear campos, criar cálculos, visualizar suas alterações e muito mais.

### D: grade de metadados

Selecione o botão da grade de metadados para ver os campos na sua fonte de dados como linhas.Essa exibição é útil para entender a estrutura da sua fonte de dados.

## Configurar fontes de dados

Depois que você se conectar a seus dados, use a página Fonte de Dados para configurar a fonte de dados e preparar os dados para análise.Há diversas configurações opcionais que você pode fazer antes de iniciar sua análise.As configurações que você faz na página Fonte de dados criam a fonte de dados que o Tableau usa para interpretar e interagir com seus dados.

[Planejar a fonte de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_plan.htm)

[Relacionar os dados](https://help.tableau.com/current/pro/desktop/pt-br/relate_tables.htm)

[Conectar a uma consulta de SQL personalizado](https://help.tableau.com/current/pro/desktop/pt-br/customsql.htm)

[Unir colunas de dados](https://help.tableau.com/current/pro/desktop/pt-br/joining_tables.htm)

[Unir linhas de dados](https://help.tableau.com/current/pro/desktop/pt-br/union.htm)

[Converter um campo em um campo de data](https://help.tableau.com/current/pro/desktop/pt-br/data_dateparse.htm)

[Dinamizar dados de colunas para linhas](https://help.tableau.com/current/pro/desktop/pt-br/pivot.htm)

[Limpar dados do Excel, CSV, PDF e do Planilhas Google com o Interpretador de dados](https://help.tableau.com/current/pro/desktop/pt-br/data_interpreter.htm)

### Edite e classifique os campos na grade de dados

É possível fazer alterações nos campos da grade de dados.Você pode renomear os campos, agrupá-los, criar aliases, criar campos calculados, alterar o tipo de dados e converter para uma medida.

[Compreender melhorias na nomeação e detecção de tipos de campos](https://help.tableau.com/current/pro/desktop/pt-br/data_clean_adm.htm)

[Introdução a cálculos no Tableau](https://help.tableau.com/current/pro/desktop/pt-br/calculations_calculatedfields_create.htm)

[Converter um campo em um campo de data](https://help.tableau.com/current/pro/desktop/pt-br/data_dateparse.htm)

[Tipos de dados](https://help.tableau.com/current/pro/desktop/pt-br/datafields_typesandroles_datatypes.htm)

[Tipos de campo: dimensões e medidas, azul e verde](https://help.tableau.com/current/pro/desktop/pt-br/datafields_typesandroles.htm)

## Gerenciar fontes de dados

[Editar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/howto_connect.htm)

[Atualizar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/refreshing_data.htm)

[Substituir fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/connect_basic_replace.htm)

[Fechar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/close_connection.htm)

[Salvar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/export_connection.htm)

[Executar o SQL inicial](https://help.tableau.com/current/pro/desktop/pt-br/connect_basic_initialsql.htm)