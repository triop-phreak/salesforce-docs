---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 38eefba8c059496ba0151814c93063c629f958994eae11a9a1a3ce530dc8f11f
title: Serviço Propriedades internas da fonte de dados do Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server_process_internal-data-source_service.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server_process_internal-data-source_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 29aa58a61872a6a17bcc7ede46eb6e5d9b7955d0df6a25857b6b85ac60d870af
description: Understand the Tableau Server Internal Data Source Properties service.
---
[Pular para o conteúdo principal](#main-content)

# Serviço Propriedades internas da fonte de dados do Tableau Server

O serviço Propriedades internas da fonte de dados do Tableau Server foi introduzido na versão 2020.1.0 e se comunica com o serviço Propriedades da fonte de dados. Ele é gerenciado internamente pelo Tableau Server e não pode ser configurado por um administrador.

Uma instância do serviço Propriedades internas da fonte de dados é configurada automaticamente em qualquer nó que tenha uma instância do serviço Propriedades da fonte de dados.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Serviço Propriedades internas da fonte de dados</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O status do Serviço Propriedades da fontes de dados fica visível na Página de status e na linha de comando, usando o comando <code>tsm status -v</code>. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/service_viewstatus.htm" class="xref">Exibir o status de processos do servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registros</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Os registros gerados pelo Serviço Propriedades internas da fonte de dados são encontrados em <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>tdsnativeservice</code>. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/logs_loc.htm" class="xref">Locais de arquivo de registro e registros do Tableau Server</a>.</td></tr></tbody></table>

## Registrar arquivos do serviço Propriedades internas da fonte de dados

O serviço Propriedades internas da fonte de dados cria dois conjuntos de arquivos de registro:

- `control-tdsnativeservice_*.log`. Esses registros conterão informações sobre a inicialização e ativação do serviço.
- `nativeapi_tdsnativeservice_*.log`. Os erros ou problemas são registrados aqui.

Para obter mais informações, consulte [Instantâneos do arquivo de log (Arquivar logs)](https://help.tableau.com/current/server-linux/pt-br/logs_archive.htm).

## Serviço Propriedades internas da fonte de dados em um cluster de vários nós

Uma instância dos serviços Propriedades internas da fonte de dados é adicionada a qualquer nó que tenha uma instância do Propriedades da fonte de dados configurada. Como o serviço Propriedades internas da fonte de dados é gerenciado internamente pelo Tableau, não há nada que um administrador possa configurar relacionado ao serviço.