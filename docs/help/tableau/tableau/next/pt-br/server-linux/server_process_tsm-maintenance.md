---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7f3d2a61e2c61a44f92352d7d658018f3c635c35c0f834d7a676c26e6b042940
title: Serviços de manutenção do TSM do Tableau Server
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server-linux/server_process_tsm-maintenance.md
canonical_url: https://help.tableau.com/v0.0/server-linux/pt-br/server_process_tsm-maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4f70f4f071159d986fefa1eac0fe8ec4f0b498600452ba28426ae955d6815cef
description: Understand the Tableau Server TSM Maintenance Services.
---
[Pular para o conteúdo principal](#main-content)

# Serviços de manutenção do TSM do Tableau Server

Há três Serviços de manutenção do TSM instalados em cada nó do cluster: manutenção do banco de dados, backup/restauração e importação/exportação do site.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processos</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Database Maintenance, Backup/Restore e Site Import/Export.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O status dos serviços de manutenção do TSM não está visível na página Status. Use a CLI do TSM para exibir o status. Para obter mais informações, consulte <a href="https://help.tableau.com/v0.0/server-linux/pt-br/service_viewstatus.htm" class="xref">Exibir o status de processos do servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registros</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Os logs gerados pelo processo  Service Manager estão localizados no <code> <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code></code>, nos diretórios <code>databasemaintenance</code>, <code>backuprestore</code> e <code>siteimportexport </code> Para obter mais informações, consulte <a href="https://help.tableau.com/v0.0/server-linux/pt-br/logs_loc.htm" class="xref">Locais de arquivo de registro e registros do Tableau Server</a>.</td></tr></tbody></table>

Esses serviços permanecem parados, a menos que uma tarefa de manutenção específica exija que eles sejam iniciados pelo administrador. Não é necessária a configuração de alta disponibilidade adicional para esses serviços. Esses serviços são usados somente para tarefas de manutenção, como backup e restauração, e não devem afetar o funcionamento do Tableau Server para os usuários finais.