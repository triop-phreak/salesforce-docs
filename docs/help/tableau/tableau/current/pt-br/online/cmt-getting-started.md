---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6294a05d72e9f41aa4d4c0812cefdfaaff5e610057e22f25c54eb241ff1ea785
title: Primeiros passos da Content Migration Tool do Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/cmt-getting-started.md
canonical_url: https://help.tableau.com/current/online/pt-br/cmt-getting-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 45e7e4b88a76cc0020ae8b948102ae995e79e788abba647809befea35efc6cb8
description: Get started with the Content Migration Tool, including requirements and compatibility.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Introdução ao Content Migration Tool do Tableau

Este artigo o ajudará a começar a usar o Content Migration Tool do Tableau. Ele contém links para outros artigos sobre as informações que devem ser preparadas antes de instalar o Content Migration Tool, além das etapas de elaboração de um plano de migração e atualização das instalações atuais.

## Pré-Instalação

### Requisitos de instalação

A Content Migration Tool só pode ser instalada nos sistemas operacionais Windows. Antes da instalação, conecte-se ao site de origem do Tableau (o site do qual você está migrando) e o site de destino (o site para o qual você está migrando) do computador em que o Content Migration Tool está instalado. Os sites de origem e destino devem ter uma licença válida do [Advanced Management](https://help.tableau.com/current/online/pt-br/itm_intro.htm). Para obter mais informações sobre a instalação e atualização Content Migration Tool, consulte [Instalação do Content Migration Tool do Tableau](https://help.tableau.com/current/online/pt-br/cmt-install.htm).

### Compatibilidade com Tableau Cloud

A versão do Content Migration Tool 2022.2.1 e posteriores oferecem suporte à migração de conteúdo para todas as implantações do Tableau Cloud. É recomendável instalar a versão mais recente na página de downloads do [Tableau Advanced Management](https://www.tableau.com/pt-br/support/releases/advanced-management) para aproveitar os recursos e as correções mais recentes.

### Compatibilidade com Tableau Server

O Content Migration Tool aceita a migração de conteúdo para as versões do Tableau Server 2019.3 e posteriores.

A tabela lista versões compatíveis do Tableau Server com base na versão instalada do Content Migration Tool.

| Versão do CMT | Tableau Server Versão |
| --- | --- |
| 2025.2x | 2023.3x - 2025.1.x |
| 2025.1x | 2023.3x - 2025.1.x |
| 2024.3x | 2022.3x - 2024.2.x |
| 2024.2x | 2022.3x - 2024.2.x |
| 2024.1x | 2022.1x - 2024.1.x |
| 2023.3.x | 2021.4.x - 2023.3.x |
| 2023.2.x | 2021.3.x - 2023.2.x |
| 2023.1.x | 2021.2.x - 2023.1.x |
| 2022.4.x | 2021.1.x - 2022.4.x |
| 2022.3.x | 2020.4.x - 2022.3.x |
| 2022.2.x | 2020.3.x - 2022.2.x |
| 2022.1.x | 2020.2.x - 2022.1.x |
| 2021.4.x | 2020.1.x - 2021.4.x |
| 2021.3.x | 2019.4.x - 2021.3.x |
| 2021.2.x | 2019.3.x - 2021.2.x |
| 2021.1.x | 2019.3.x - 2021.1.x |
| 2020.4.x | 2019.3.x - 2020.4.x |
| 2020.3.x | 2019.3.x - 2020.3.x |

**Observação:** se você tiver uma implantação do Tableau Server, poderá migrar conteúdo entre projetos em uma instalação do Tableau Server e um site do Tableau Cloud. Os dois sites devem ter uma licença válida do Advanced Management.

### Compatibilidade com o conteúdo do Tableau

O Content Migration Tool é compatível com a migração de pastas de trabalho e fontes de dados publicadas salvas nas oito versões mais recentes do Tableau. Embora você possa migrar as fontes de dados existentes, apenas as fontes de dados que usam os tipos de conexão na tabela abaixo podem ser alteradas e modificadas durante a migração. Para obter mais informações, consulte [Planos de migração: pastas de trabalho](https://help.tableau.com/current/online/pt-br/cmt-plan_workbooks.htm) e [Planos de migração: fontes de dados publicadas](https://help.tableau.com/current/online/pt-br/cmt-plan_datasources.htm).

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Actian Matrix</p><p>Actian Vectorwise</p><p>Amazon Athena</p><p>Amazon Aurora</p><p>Amazon EMR</p><p>Amazon Redshift</p><p>Apache Drill</p><p>Aster Database</p><p>Box</p><p>Cloudera Hadoop</p><p>Arquivo de texto delimitado</p><p>EXASOL</p><p>Firebird</p><p>Google Analytics</p><p>Google BigQuery</p><p>Google Cloud SQL</p></td><td><p>Google Drive</p><p>HortonWorks Hadoop Hive</p><p>HP Vertica</p><p>IBM DB2</p><p>IBM Netezza</p><p>Map R Hadoop Hive</p><p>Microsoft Access</p><p>Microsoft Analysis Services</p><p>Microsoft Excel</p><p>Microsoft Excel Direct</p><p>Microsoft OneDrive</p><p>Microsoft SQL Server</p><p>MySQL</p><p>OData</p><p>Oracle</p><p>Oracle Essbase</p></td><td><p>Pivotal Greenplum Database</p><p>PostgreSQL</p><p>Progress OpenEdge</p><p>Salesforce</p><p>SAP HANA</p><p>SAP Sybase ASE</p><p>SAP Sybase IQ</p><p>Snowflake</p><p>Spark SQL</p><p>Arquivo de estatística</p><p>Extração do Tableau</p><p>Fonte de dados publicada do Tableau</p><p>Teradata</p><p>Arquivo de texto</p><p>Conector de dados da Web</p><p>Outros bancos de dados (ODBC)</p></td></tr></tbody></table>

## Pós-instalação

### Limitações ao migrar conteúdo

Antes de começar, verifique se compreendeu as limitações ao migrar conteúdo usando o Content Migration Tool. Para obter mais informações, consulte [Limitações de migração](https://help.tableau.com/current/online/pt-br/cmt-migration_limitations.htm).

### Criar um plano de migração

A Content Migration Tool apresenta o conteúdo de migração em todos os projetos em um único site, para um novo site na mesma instância do Tableau Server e para sites existentes em diferentes instâncias do Tableau Server. É possível salvar e usar novamente o plano criado para futuras migrações. Para obter mais informações, consulte o [Visão geral do plano de migração](https://help.tableau.com/current/online/pt-br/cmt-depl_plan_overview.htm).