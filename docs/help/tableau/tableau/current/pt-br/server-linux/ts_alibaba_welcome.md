---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c961ceca5222c8df4ac5cd54f3134249b2d0f70e3663480b41193381f9ff5a6c
title: Instalar o Tableau Server na Alibaba Cloud
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/ts_alibaba_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/ts_alibaba_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 30a69806428ba152a1dcb56aed61ab1278fcf7598e310a2afe92c76b0698a890
description: As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado
---
[Pular para o conteúdo principal](#main-content)

# Instalar o Tableau Server na Alibaba Cloud

## Este é um conteúdo arquivado

As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado.

Para obter o conteúdo de implantação mais recente do Tableau Server, consulte a seção [Implantar](https://help.tableau.com/current/server-linux/pt-br/install.htm) da ajuda do Tableau Server.

Para os clientes que têm acesso, recomendamos Tableau Cloud. Para obter mais detalhes, consulte:

- [Guia de migração manual do Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/emg_intro.htm)
- [Avaliação do Tableau Cloud para administrador](https://help.tableau.com/current/server-linux/pt-br/install.htm)
- [Tableau Cloud: Introdução ao administrador](https://www.tableau.com/pt-br/learn/get-started/online-admin)

## Introdução

Ao instalar o Tableau Server em uma instância do Elastic Compute Service (ECS) da Alibaba Cloud, você ainda terá os recursos avançados do Tableau Server em um ambiente local. Executar o Tableau Server na instância do ECS é uma excelente escolha se desejar ter a flexibilidade de escalar horizontal ou verticalmente, sem precisar comprar e manter uma frota de servidores onerosa. Por exemplo, é possível configurar o Tableau Server para ficar altamente disponível e integrá-lo a todos os aplicativos empresariais comuns (por exemplo, o Active Directory) dos quais muitas organizações dependem.

Procurando o Tableau Server no Windows? Consulte [Instalar o Tableau Server na Alibaba Cloud](https://help.tableau.com/current/server/pt-br/ts_alibaba_welcome.htm "Abre o tópico em uma nova guia do navegador").

Você pode armazenar os dados usados com o Tableau Server nos seguintes bancos de dados da Alibaba:

- [Apsara DB RDS para Microsoft SQL Server](https://www.alibabacloud.com/product/apsaradb-for-rds-sql-server): um serviço de hospedagem de banco de dados sob demanda para o Microsoft SQL Server.
- [Apsara DB RDS para MySQL](https://www.alibabacloud.com/product/apsaradb-for-rds-mysql): um serviço de hospedagem de banco de dados sob demanda para MySQL.
- [Apsara DB RDS para PostgreSQL](https://www.alibabacloud.com/product/apsaradb-for-rds-postgresql): um serviço de hospedagem de banco de dados sob demanda para PostgreSQL.

Você pode usar os seguintes [conectores](https://help.tableau.com/current/pro/desktop/pt-br/help.htm#exampleconnections_overview.htm) de dados nativos para se conectar aos seus dados na Alibaba Cloud:

- [Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/pt-br/examples_sqlserver.htm): conectar-se a um banco de dados Microsoft SQL Server.
- [MySQL](https://help.tableau.com/current/pro/desktop/pt-br/examples_mysql.htm): conectar-se a um banco de dados MySQL.
- [PostgreSQL](https://help.tableau.com/current/pro/desktop/pt-br/examples_postgresql.htm): conectar-se a um banco de dados PostgreSQL.
- [Outros bancos de dados (JDBC)](https://help.tableau.com/current/pro/desktop/pt-br/examples_otherdatabases_jdbc.htm): conecta-se a um banco de dados utilizando a padrão de Conectividade do Banco de Dados Java (JDBC).
- [Outros bancos de dados (ODBC)](https://help.tableau.com/current/pro/desktop/pt-br/examples_otherdatabases.htm): conecta-se a um banco de dados usando o padrão ODBC (Open Database Connectivity).

## Outros artigos nesta seção