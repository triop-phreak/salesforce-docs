---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a04c6a16556fb25cda8229b7934437931f107826d8a4aa1b921970316a4787f8
title: Instalar o Tableau Server no Microsoft Azure
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/ts_azure_welcome.md
canonical_url: https://help.tableau.com/current/server/pt-br/ts_azure_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bdce53173887d530d600a1ceeb46106954e0a814056d69f461af43f65497bdd3
description: As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado
---
[Pular para o conteúdo principal](#main-content)

# Instalar o Tableau Server no Microsoft Azure

## Este é um conteúdo arquivado

As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado.

Para obter o conteúdo de implantação mais recente do Tableau Server, consulte a seção [Implantar](https://help.tableau.com/current/server/pt-br/install.htm) da ajuda do Tableau Server.

Para os clientes que têm acesso, recomendamos Tableau Cloud. Para obter mais detalhes, consulte:

- [Guia de migração manual do Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/emg_intro.htm)
- [Avaliação do Tableau Cloud para administrador](https://help.tableau.com/current/server-linux/pt-br/install.htm)
- [Tableau Cloud: Introdução ao administrador](https://www.tableau.com/pt-br/learn/get-started/online-admin)

## Introdução

Ao instalar o Tableau Server em uma máquina virtual (VM) do Microsoft Azure, você ainda terá os recursos avançados do Tableau Server em um ambiente local. Executar o Tableau Server em uma VM do Microsoft Azure será uma excelente escolha se você desejar ter a flexibilidade de escalar horizontal ou verticalmente sem precisar comprar e manter uma frota cara de servidores. Por exemplo, é possível configurar o Tableau Server para ficar altamente disponível e integrá-lo a todos os aplicativos empresariais comuns (por exemplo, o Active Directory) dos quais muitas organizações dependem.

Procurando o Tableau Server no Linux? Consulte [Instalar o Tableau Server no Microsoft Azure](https://help.tableau.com/current/server-linux/pt-br/ts_azure_welcome.htm "Abre o tópico em uma nova guia do navegador").

O Tableau Server pode aproveitar muitos recursos nativos do Azure:

- [Banco de Dados SQL do Azure](https://docs.microsoft.com/en-us/azure/sql-database/): banco de dados relacional como um serviço que usa o Microsoft SQL Server Engine.
- [Azure Synapse Analytics](https://docs.microsoft.com/en-us/azure/sql-data-warehouse/): (antigo Azure SQL Data Warehouse) sistema de banco de dados distribuído de processamento paralelo massivo (MPP) baseado na nuvem.
- [Apache Spark no Azure HDInsight](https://docs.microsoft.com/en-us/azure/hdinsight/hdinsight-apache-spark-overview): estrutura de processamento paralelo de código aberto para aplicativos de análise de big data.
- [Azure Active Directory](https://docs.microsoft.com/en-us/azure/active-directory/): serviço de gerenciamento de identidade e diretório baseado na nuvem.

Além disso, você pode armazenar os dados usados no Tableau Server por meio de qualquer um dos seguintes recursos da Microsoft. O Tableau fornece [conectores](https://help.tableau.com/current/pro/desktop/pt-br/help.htm#exampleconnections_overview.htm) de dados nativos que permitem a conexão com dados nas seguintes fontes de dados da Microsoft:

- [Azure Synapse Analytics](https://help.tableau.com/current/pro/desktop/pt-br/examples_azure_sql_dw.htm): warehouse de dados na nuvem para empresas.
- [Microsoft Access](https://help.tableau.com/current/pro/desktop/pt-br/examples_access.htm): sistema de gerenciamento de banco de dados relacional incluído no Microsoft Office.
- [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/pt-br/examples_msas.htm): ferramenta de mineração de dados e de processamento de transações e análises on-line (OLAP) do Microsoft SQL Server.
- [Microsoft Excel](https://help.tableau.com/current/pro/desktop/pt-br/examples_excel.htm): planilha incluída no Microsoft Office.
- [Microsoft PowerPivot](https://help.tableau.com/current/pro/desktop/pt-br/examples_powerpivot.htm): complemento do Microsoft Excel que permite importar dados de várias fontes para uma única pasta de trabalho, criar tabelas dinâmicas e gráficos dinâmicos e analisar os dados.
- [Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/pt-br/examples_sqlserver.htm): sistema de gerenciamento de banco de dados relacional que usa SQL (Structured Query Language).

## Outros artigos nesta seção