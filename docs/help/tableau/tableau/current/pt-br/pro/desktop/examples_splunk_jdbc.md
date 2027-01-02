---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: faf2c853570996d20833c441af444e9447870000090d3b68fa408e7b6a5e6ab5
title: Splunk JDBC
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/examples_splunk_jdbc.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/examples_splunk_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d1c72319b975c59098b42698bd26ff4f08772f76e23628769ed4651a780c1ff0
description: Connect Tableau to Splunk data using the JDBC connector and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Pular para o conteúdo principal](#main-content)

# Splunk JDBC

**Nota:** no lugar deste conector, recomendamos que você use o [conector JDBC Splunk no Tableau Exchange](https://exchange.tableau.com/products/931 "Link para informações sobre o conector Splunk JDBC no Tableau Exchange").Siga as instruções na página do Exchange para se conectar usando o conector JDBC Denodo.

Este artigo descreve como conectar o Tableau aos dados do Splunk e como configurar a fonte de dados usando o conector Splunk JDBC.

## Antes de começar

Antes de começar, colete estas informações de conexão:

- URL do servidor, incluindo o nome do banco de dados, se houver vários bancos de dados
- Nome de usuário e senha
- Token de acesso
- HTTPEventCollectorToken

### Driver necessário

Este conector exige um driver para se comunicar com o banco de dados. Se o driver não estiver instalado no computador, o Tableau exibirá uma mensagem na caixa de diálogo de conexão com um link para a página [Download do driver](https://www.tableau.com/pt-br/support/drivers), na qual é possível encontrar links para o driver e instruções de instalação.

## Fazer a conexão e configurar a fonte de dados

1. Inicie o Tableau e, em Conectar, selecione Splunk JDBC.Para obter uma lista completa de conexões de dados, selecione Mais, em Para um servidor.Em seguida, execute estes procedimentos:
    
    1. Insira a URL do servidor.Você deve usar HTTPS para se conectar aos dados do Splunk.
    2. Insira seu nome de usuário e sua senha.
    3. Selecione Fazer logon
        
        Se o Tableau não conseguir fazer a conexão, verifique se as suas credenciais estão corretas. Se ainda assim não conseguir se conectar, seu computador está enfrentando problemas para localizar o servidor. Entre em contato com o administrador de rede ou de banco de dados para obter assistência.
2. Na página da fonte de dados, faça o seguinte:
    
    1. (Opcional) Selecione o nome da fonte de dados padrão na parte superior da página e, em seguida, insira um nome de fonte de dados exclusivo para uso no Tableau. Por exemplo, use uma convenção de nomeação de fonte de dados que ajude os outros usuários da fonte de dados a deduzir a qual fonte de dados devem se conectar.
    2. Em Pesquisas salvas, insira um nome de pesquisa salva na caixa de texto ou selecione uma pesquisa salva da lista, e arraste-a para a caixa na parte superior da página da fonte de dados.
    3. Selecione a guia de planilha para iniciar a sua análise.

## Consulte também

- [Configurar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_prepare.htm) – Adicione mais dados a esta fonte de dados ou prepare os dados antes de analisá-los.
- [Criar gráficos e analisar dados](https://help.tableau.com/current/pro/desktop/pt-br/design_and_analyze.htm) – Inicie a análise de dados.