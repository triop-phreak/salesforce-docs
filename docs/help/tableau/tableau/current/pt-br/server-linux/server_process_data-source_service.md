---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 88938660f174c325725b580541ad7fc5dfe2640a9d1d2b1ebbdc12d2db8ed3a5
title: Serviço Propriedades da fonte de dados do Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server_process_data-source_service.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server_process_data-source_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 65adfe7722f4a13782ddc1c98ebc7463e931574ca131b5dc1526ce1a6825a36d
description: Understand the Tableau Server Data Source Properties service.
---
[Pular para o conteúdo principal](#main-content)

# Serviço Propriedades da fonte de dados do Tableau

Introduzido na versão 2020.1.0, o serviço Propriedades da fonte de dados do Tableau fornece metadados para fonte de dados publicada do Servidor de aplicativos (VizPortal) para serviços de clientes como Pergunte aos dados.

> [!WARNING]
> 
> **Observação**: o recurso Pergunte aos dados do Tableau foi descontinuado no Tableau Cloud em fevereiro de 2024 e no Tableau Server versão 2024.2.

Uma instância do serviço Propriedades da fonte de dados é configurada no nó inicial do Tableau Server. Você pode adicionar instâncias complementares ao nó inicial ou a outros nós em uma instalação de vários nós. Configure pelo menos uma instância do serviço Propriedades da fonte de dados em qualquer nó que tenha uma instância do Servidor de aplicativos.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Serviço Propriedades da fonte de dados</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O status do Serviço Propriedades da fonte de dados fica visível na Página de status e na linha de comando, usando o comando <code>tsm status -v</code>. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/service_viewstatus.htm" class="xref">Exibir o status de processos do servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registros</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Os registros gerados pelo Serviço Propriedades da fonte de dados são encontrados em <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>tdsservice</code>. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/logs_loc.htm" class="xref">Locais de arquivo de registro e registros do Tableau Server</a>.</td></tr></tbody></table>

## Arquivos de registro do Serviço Propriedades da fonte de dados

O serviço Propriedades da fonte de dados cria dois conjuntos de arquivos de registro:

- `control-tdsservice*.log`. Esses registros conterão informações sobre a inicialização e ativação do serviço.
- `tdsservice_*.log`. Os erros ou problemas são registrados aqui.

Para obter mais informações, consulte [Instantâneos do arquivo de log (Arquivar logs)](https://help.tableau.com/current/server-linux/pt-br/logs_archive.htm).

## Serviço Propriedades da fonte de dados em um cluster de vários nós

A forma como você configura o serviço Propriedades da fonte de dados em um cluster de vários nós em um cluster de vários nós depende de como você configura os nomes. Você deve ter pelo menos uma instância do serviço em qualquer instalação do Tableau Server. Além disso, configure pelo menos uma instância do Propriedades da fonte de dados em qualquer nó configurado com o Servidor de aplicativos (VizPortal).