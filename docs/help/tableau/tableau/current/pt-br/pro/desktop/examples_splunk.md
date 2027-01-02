---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ff255049755d7dcdb486b644eba7f587ee677a7299ee887439c4d21f953307f2
title: Splunk (descontinuado)
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/examples_splunk.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/examples_splunk.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fa9fe3e281f4d70ef99746d3ee6a5ccf099d6ffe064d73e6753e244742220f1e
description: Connect Tableau to Splunk data using the ODBC connector and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Pular para o conteúdo principal](#main-content)

# Splunk (descontinuado)

**Observação:** o conector do Splunk foi descontinuado.No lugar deste conector, recomendamos que você use o [conector Splunk no Tableau Exchange](https://exchange.tableau.com/products/931 "Link para informações sobre o conector JDBC Dremio no Tableau Exchange").Siga as instruções na página do Exchange para se conectar usando o conector Splunk.

**Observação:** o conector Splunk ODBC é compatível com o Splunk Enterprise 6.

No entanto, você pode criar uma união cruzada de dados com os dados do Splunk e os dados de diferentes banco de dados (ou arquivos) com uma exceção.Após adicionar uma nova conexão à fonte de dados do Tableau, você deve clicar duas vezes na tabela do painel esquerdo para colocá-la na tela.Não é possível arrastar a tabela do painel esquerdo para a tela, conforme faria normalmente ao criar uma união cruzada de banco de dados.Para obter mais informações sobre uniões cruzadas de banco de dados, consulte [Unir colunas de dados](https://help.tableau.com/current/pro/desktop/pt-br/joining_tables.htm#integration).

Observação: A criação de união cruzada de bando de dados entre as tabelas Splunk não é aceita.Uma união cruzada de banco de dados entre as tabelas Splunk faz com que todas as conexões na fonte de dados do Tableau desapareçam, exceto a última conexão do Splunk.

## Consulte também

- [Configurar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_prepare.htm) – Adicione mais dados a esta fonte de dados ou prepare os dados antes de analisá-los.
- [Criar gráficos e analisar dados](https://help.tableau.com/current/pro/desktop/pt-br/design_and_analyze.htm) – Inicie a análise de dados.