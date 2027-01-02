---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eab1aad46221d9ca9997be7a567097ef1b88dc7bf73c22241202736cf7d00bf7
title: Instalar o Tableau Server na Amazon Web Services
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/ts_aws_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/ts_aws_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4e75ea942813a87ff6a90b7d0ae8e45508b92d75c41d096bdf390333abdc7cd5
description: As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado
---
[Pular para o conteúdo principal](#main-content)

# Instalar o Tableau Server na Amazon Web Services

## Este é um conteúdo arquivado

As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado.

Para obter o conteúdo de implantação mais recente do Tableau Server, consulte a seção [Implantar](https://help.tableau.com/current/server-linux/pt-br/install.htm) da ajuda do Tableau Server.

Para os clientes que têm acesso, recomendamos Tableau Cloud. Para obter mais detalhes, consulte:

- [Guia de migração manual do Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/emg_intro.htm)
- [Avaliação do Tableau Cloud para administrador](https://help.tableau.com/current/server-linux/pt-br/install.htm)
- [Tableau Cloud: Introdução ao administrador](https://www.tableau.com/pt-br/learn/get-started/online-admin)

## Introdução

Ao instalar o Tableau Server em uma máquina virtual (VM) da Amazon Web Services (AWS), você ainda terá os recursos avançados doTableau Server em um ambiente local. Executar o Tableau Server na VM da AWS é uma excelente escolha se desejar ter a flexibilidade de escalar horizontal ou verticalmente, sem precisar comprar e manter uma frota de servidores onerosa. Por exemplo, é possível configurar o Tableau Server para ficar altamente disponível e integrá-lo a todos os aplicativos empresariais comuns (por exemplo, o Active Directory) dos quais muitas organizações dependem.

Procurando o Tableau Server no Windows? Consulte [Instalar o Tableau Server na Amazon Web Services](https://help.tableau.com/current/server/pt-br/ts_aws_welcome.htm "Abre o tópico em uma nova guia do navegador").

Tableau Server pode aproveitar muitos serviços nativos da AWS:

- [Amazon CloudWatch](https://aws.amazon.com/cloudwatch): monitora os componentes da sua solução baseada em AWS.
- [Amazon Route53](https://aws.amazon.com/route53): o serviço DNS da Web para conectar as solicitações do usuário à sua infraestrutura da AWS.
- [AWS Certificate Manager](https://aws.amazon.com/certificate-manager): ajuda a implantar os certificados SSL e TLS para usar com a AWS.
- [AWS CloudFormation](https://aws.amazon.com/cloudformation): ajuda a criar e gerenciar recursos relacionados da AWS de forma controlada usando modelos predefinidos.
- [Elastic Load Balancing](https://aws.amazon.com/elasticloadbalancing): você pode usar o Elastic Load Balancing para propagar as solicitações em vários gateways do Tableau.

Além disso, você pode armazenar os dados usados no Tableau Server por meio de qualquer um dos seguintes recursos da AWS. O Tableau fornece [conectores](https://help.tableau.com/current/pro/desktop/pt-br/help.htm#exampleconnections_overview.htm) de dados nativos que permitem a conexão com dados nas seguintes fontes de dados da AWS:

- [Amazon Athena](https://help.tableau.com/current/pro/desktop/pt-br/examples_amazonathena.htm): serviço de consulta interativa que pode ser usado para analisar os dados no Amazon S3 usando SQL.
- [Amazon Aurora para MySQL](https://help.tableau.com/current/pro/desktop/pt-br/examples_amazonaurora.htm): banco de dados de alto desempenho compatível com MySQL.
- [Amazon EMR Hadoop Hive](https://help.tableau.com/current/pro/desktop/pt-br/examples_amazonemr.htm): estrutura Hadoop gerenciada para o processamento de grandes quantidades de dados.
- [Amazon Redshift](https://help.tableau.com/current/pro/desktop/pt-br/examples_amazonredshift.htm): solução de data warehousing para armazenar e extrair grandes quantidades de dados.
- Amazon RDS (Amazon Relational Database Service): a solução de banco de dados relacionais suporta [Amazon Aurora para MySQL](https://help.tableau.com/current/pro/desktop/pt-br/examples_amazonaurora.htm), [PostgreSQL](https://help.tableau.com/current/pro/desktop/pt-br/examples_postgresql.htm), [MySQL](https://help.tableau.com/current/pro/desktop/pt-br/examples_mysql.htm), [MariaDB](https://help.tableau.com/current/pro/desktop/pt-br/examples_mariadb.htm), [Oracle](https://help.tableau.com/current/pro/desktop/pt-br/examples_oracle.htm) e [Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/pt-br/examples_sqlserver.htm).
- Amazon S3 (Amazon Simple Storage Service): solução de armazenamento baseado em nuvem.

## Outros artigos nesta seção