---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 968bbeefd9608527e0da87e41b94392a168201d53d66ffa8bdc69c1c4749cf53
title: Oracle Netsuite
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/examples_oraclenetsuite.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/examples_oraclenetsuite.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4866ead29f5d8059cdb3e8dbe6821381219457ee5e163977ea3c2fbc4f1a73c3
description: Connect Tableau to Oracle NetSuite and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Oracle NetSuite

Este artigo descreve como conectar o Tableau a banco de dados do Oracle NetSuite e configurar a fonte de dados.

## Antes de começar

Antes de começar, colete estas informações de conexão:

- ID da conta do ambiente.
- Informação de autenticação

### Driver necessário

Este conector exige um driver para se comunicar com o banco de dados. Se o driver não estiver instalado no computador, o Tableau exibirá uma mensagem na caixa de diálogo de conexão com um link para a página [Download do driver](https://www.tableau.com/pt-br/support/drivers), na qual é possível encontrar links para o driver e instruções de instalação.

## Fazer a conexão e configurar a fonte de dados

1. Inicie o Tableau e em Conectar, selecione Oracle NetSuite. Para uma lista completa de conexões de dados, selecione Mais, em Para um servidor. Em seguida, execute estes procedimentos:

1. Insira a ID do aplicativo.
2. Insira as informações de autenticação.
3. Selecione Fazer logon.
**Observação**: se o Tableau não conseguir fazer a conexão, verifique se as suas credenciais estão corretas. Se você ainda não conseguir se conectar, entre em contato com seu banco de dados ou administrador de rede.

3. Na página da fonte de dados, conclua o seguinte etapa:

a. (Opcional) Selecione o nome da fonte de dados na parte superior da página e, em seguida, insira um nome de fonte de dados exclusivo.

b. Na lista suspensa Banco de dados, selecione um banco de dados.

c. Em Tabela, selecione uma tabela ou use o campo de pesquisa para procurar uma tabela pelo nome.

d. Arraste uma tabela para a tela e selecione a guia da planilha para iniciar sua análise.

## Consulte também

- [Configurar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_prepare.htm) – Adicione mais dados a esta fonte de dados ou prepare os dados antes de analisá-los.
- [Criar gráficos e analisar dados](https://help.tableau.com/current/pro/desktop/pt-br/design_and_analyze.htm) – Inicie a análise de dados.