---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1047e499ba38e40e7e206d41623f11b7f9a5817b8c615bea8c53191d393a1c47
title: Instalar o Tableau Server  no Google Cloud Platform
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/ts_gcp_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/ts_gcp_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 13cceb48cf951440e894df677e952574073ec0af4a7b0724ac97eaa41681a47b
description: As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado
---
[Pular para o conteúdo principal](#main-content)

# Instalar o Tableau Server no Google Cloud Platform

## Este é um conteúdo arquivado

As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado.

Para obter o conteúdo de implantação mais recente do Tableau Server, consulte a seção [Implantar](https://help.tableau.com/current/server-linux/pt-br/install.htm) da ajuda do Tableau Server.

Para os clientes que têm acesso, recomendamos Tableau Cloud. Para obter mais detalhes, consulte:

- [Guia de migração manual do Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/emg_intro.htm)
- [Avaliação do Tableau Cloud para administrador](https://help.tableau.com/current/server-linux/pt-br/install.htm)
- [Tableau Cloud: Introdução ao administrador](https://www.tableau.com/pt-br/learn/get-started/online-admin)

## Introdução

Ao instalar o Tableau Server em uma máquina virtual (VM) do Google Compute Engine você ainda terá as capacidades avançadas do Tableau Server em um ambiente local. Executar o Tableau Server em uma VM do GCE é uma excelente escolha se desejar ter a flexibilidade de escalar horizontal ou verticalmente sem precisar comprar e manter uma frota de servidores cara. Por exemplo, é possível configurar o Tableau Server para ficar altamente disponível e integrá-lo a todos os aplicativos empresariais comuns (por exemplo, o Active Directory) dos quais muitas organizações dependem.

Procurando o Tableau Server no Windows? Consulte [Instalar o Tableau Server na Google Cloud Platform.](https://help.tableau.com/current/server/pt-br/ts_gcp_welcome.htm "Abre o tópico em uma nova guia do navegador").

O Tableau Server pode aproveitar muitos serviços nativos da Google Cloud :

- [Disco persistente do Google](https://cloud.google.com/persistent-disk/): armazenamento de bloquei com base na nuvem para máquinas virtuais (VMs).
- [Armazenamento da Google Cloud](https://cloud.google.com/storage/): armazenamento de objeto unificado com base na nuvem para arquivamento de dados.
- [Fluxo de dados da Google Cloud](https://cloud.google.com/dataflow/): serviço com base na nuvem para stream e processamento de dados em lote.
- [Google Cloud Dataproc](https://cloud.google.com/dataproc/): serviço com base na nuvem para execução de clusters Spark e Hadoop.

Além disso, você pode armazenar os dados usados no Tableau Server por meio de qualquer um dos seguintes serviços da Google Cloud. O Tableau fornece [conectores](https://help.tableau.com/current/pro/desktop/pt-br/help.htm#exampleconnections_overview.htm) de dados nativos que permitem a conexão com dados nas seguintes fontes de dados do Google:

- [Google Analytics](https://help.tableau.com/current/pro/desktop/pt-br/examples_googleanalytics.htm): análise na Web para monitoramento e relatórios do tráfego de sites.
- [Google BigQuery](https://help.tableau.com/current/pro/desktop/pt-br/examples_googlebigquery.htm): data warehouse empresarial gerenciado para análise.
- [Google Cloud SQL](https://help.tableau.com/current/pro/desktop/pt-br/examples_googlecloudsql.htm): serviço de banco de dados SQL gerenciado.
- [Google Sheets](https://help.tableau.com/current/pro/desktop/pt-br/examples_googlesheets.htm): planilhas incluídas no Google Docs.

## Outros artigos nesta seção