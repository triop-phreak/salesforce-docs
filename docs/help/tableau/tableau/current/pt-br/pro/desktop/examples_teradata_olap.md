---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 238b41485a0c284c4be62f17a848287d2795b172fb411b18b4824da27bac0e4a
title: Conexão Teradata OLAP
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/examples_teradata_olap.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/examples_teradata_olap.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d9c35c9c00b07a1e9579895448b3af1fab9b7e0fa8a0d53b1e6846752710c41d
description: Establish a Teradata OLAP connection in Tableau and set up the data source.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Teradata OLAP Connector

Este artigo descreve como estabelecer uma conexão Teradata OLAP.

## Antes de começar

Antes de começar, colete estas informações de conexão:

- Nome da conexão
- Nome de usuário e senha

Use este conector com o Tableau Desktop em um computador com Windows.

Após se conectar aos dados do Teradata OLAP, selecione de uma lista de conexões, cada uma representando um nome da fonte de dados do sistema (DSN). Uma conexão será exibida na lista suspensa se houver um DNS de sistema para essa conexão. Use o utilitário Administrador de Fonte de Dados ODBC do Windows para criar um DSN de sistema ou entre em contato com o administrador de banco de dados.

### Driver necessário

Este conector exige um driver para se comunicar com o banco de dados. Se o driver não estiver instalado no computador, o Tableau exibirá uma mensagem na caixa de diálogo de conexão com um link para a página [Download do driver](https://www.tableau.com/pt-br/support/drivers), na qual é possível encontrar links para o driver e instruções de instalação.

## Fazer a conexão e configure a fonte de dados

1. Inicie o Tableau e, em Conectar, selecione Conector OLAP Teradata. Para obter uma lista completa de conexões de dados, selecione Mais em A um servidor. Em seguida, execute estes procedimentos:
    
    1. Selecione uma conexão na lista suspensa.
    2. Insira o nome de usuário e senha para entrar no servidor.
        
        Se o Tableau não conseguir fazer a conexão, verifique se as suas credenciais estão corretas. Se ainda assim não conseguir se conectar, seu computador está enfrentando problemas para localizar o servidor. Entre em contato com o administrador de rede ou de banco de dados para obter assistência.
    3. Selecione Fazer logon.
2. Na página da fonte de dados, faça o seguinte:
    
    1. (Opcional) Selecione o nome da fonte de dados padrão na parte superior da página e, em seguida, insira um nome de fonte de dados exclusivo para uso no Tableau. Por exemplo, use uma convenção de nomeação de fonte de dados que ajude os outros usuários da fonte de dados a deduzir a qual fonte de dados devem se conectar.
    2. Procure ou selecione um catálogo.
    3. Procure ou selecione um cubo no catálogo.
    4. Selecione a guia de planilha para iniciar a sua análise.

## Trabalhar com dados da Teradata OLAP

Os conjuntos nomeados de uma fonte de dados OLAP são exibidos na área Conjuntos do painel de Dados no Tableau. Você pode interagir com esses conjuntos nomeados da mesma forma que interage com outros conjuntos personalizados no Tableau. Para obter mais informações, consulte [Criar conjuntos](https://help.tableau.com/current/pro/desktop/pt-br/sortgroup_sets_create.htm). Você pode exibir dados subjacentes para fontes de dados Teradata OLAP, desde que o administrador do banco de dados tenha habilitado essa funcionalidade. Para obter mais informações, consulte [Visualizar dados subjacentes](https://help.tableau.com/current/pro/desktop/pt-br/inspectdata_viewdata.htm).

## Consulte também

- [Configurar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_prepare.htm) – Adicione mais dados a esta fonte de dados ou prepare os dados antes de analisá-los.
- [Criar gráficos e analisar dados](https://help.tableau.com/current/pro/desktop/pt-br/design_and_analyze.htm) – Inicie a análise de dados.