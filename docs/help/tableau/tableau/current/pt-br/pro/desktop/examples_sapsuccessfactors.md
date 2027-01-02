---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c70c4757b4ddd2606a0f8b8cce229dcfcad193ee99cd11592a5fd52392b26dff
title: SAP SuccessFactors
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/examples_sapsuccessfactors.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/examples_sapsuccessfactors.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b55aee9efc4efcc9a53dbb4372a99641cb0f6e128109df57145ccb1ddd447283
description: Connect Tableau to the SAP SuccessFactors application and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Pular para o conteúdo principal](#main-content)

# SAP SuccessFactors

Este artigo descreve como conectar o Tableau ao aplicativo SAP SuccessFactors e configurar a fonte de dados.

## Antes de começar

Antes de começar, colete estas informações de conexão a seguir:

- ID da conta do ambiente
- Informação de autenticação

### Driver necessário

Este conector exige um driver para se comunicar com o banco de dados. Se o driver não estiver instalado no computador, o Tableau exibirá uma mensagem na caixa de diálogo de conexão com um link para a página [Download do driver](https://www.tableau.com/pt-br/support/drivers), na qual é possível encontrar links para o driver e instruções de instalação.

## Fazer a conexão e configurar a fonte de dados

1. Inicie o Tableau e em Conectar, selecione SuccessFactors. Para uma lista completa de conexões de dados, selecione Mais, , em Para um servidor. Em seguida, execute estes procedimentos:
    
    1. Insira a ID do aplicativo.
    2. Insira as informações de autenticação.
    3. Selecione **Fazer logon**.
    
    **Observação**: se o Tableau não conseguir fazer a conexão, verifique se as suas credenciais estão corretas. Se você ainda não conseguir se conectar, entre em contato com o administrador da rede ou administrador do banco de dados.
2. Na página da fonte de dados, faça o seguinte:
    
    1. (Opcional) Selecione o nome da fonte de dados padrão na parte superior da página e, em seguida, insira um nome de fonte de dados exclusivo para uso no Tableau. Por exemplo, use uma convenção de nomeação de fonte de dados que ajude outros usuários a saber a qual fonte de dados devem se conectar.
    2. Na lista suspensa **Banco de dados**, selecione um banco de dados.
    3. Em **Tabela**, selecione uma tabela ou use o campo de pesquisa para procurar uma tabela pelo nome.
    
    ## Consulte também
    
    - [Configurar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_prepare.htm) – Adicione mais dados a esta fonte de dados ou prepare os dados antes de analisá-los.
    - [Criar gráficos e analisar dados](https://help.tableau.com/current/pro/desktop/pt-br/design_and_analyze.htm) – Inicie a análise de dados.