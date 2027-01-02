---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 32826e4a229762d576c0f22f2857580fc1559e3ebbb17321426adac0204e94fe
title: Serviços de manutenção do TSM do Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server_process_tsm-maintenance.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server_process_tsm-maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 778e15d6d98b2d38196bcf4c7d0cd0b2d9d30cce92f5b63382ffca552cc148bc
description: Understand the Tableau Server TSM Maintenance Services.
---
[Pular para o conteúdo principal](#main-content)

# Serviços de manutenção do TSM do Tableau Server

Há três Serviços de manutenção do TSM instalados em cada nó do cluster: manutenção do banco de dados, backup/restauração e importação/exportação do site.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processos</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Database Maintenance, Backup/Restore e Site Import/Export.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O status dos serviços de manutenção do TSM não está visível na página Status. Use a CLI do TSM para exibir o status. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/service_viewstatus.htm" class="xref">Exibir o status de processos do servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registros</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Os logs gerados pelo processo  Service Manager estão localizados no <code> <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code></code>, nos diretórios <code>databasemaintenance</code>, <code>backuprestore</code> e <code>siteimportexport </code> Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/logs_loc.htm" class="xref">Locais de arquivo de registro e registros do Tableau Server</a>.</td></tr></tbody></table>

Esses serviços permanecem parados, a menos que uma tarefa de manutenção específica exija que eles sejam iniciados pelo administrador. Não é necessária a configuração de alta disponibilidade adicional para esses serviços. Esses serviços são usados somente para tarefas de manutenção, como backup e restauração, e não devem afetar o funcionamento do Tableau Server para os usuários finais.