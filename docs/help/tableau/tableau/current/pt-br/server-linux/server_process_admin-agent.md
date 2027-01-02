---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bc06315b7aa1a8628369d96c120e4b6810d7452fa2283a93725c26cad39a7281
title: Agente de administração do Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server_process_admin-agent.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server_process_admin-agent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 621d4ac59f94a33f63bf6ea712ec55fc8411f9b031c77ef10590cde43ca480bf
description: Understand the Tableau Server Administration Agent process.
---
[Pular para o conteúdo principal](#main-content)

# Agente de administração do Tableau Server

O agente administração monitora o Serviço de coordenação para alterações na configuração ou topologia e fornece novas configurações a cada serviço (configuração) ou implanta novos serviços e remove os antigos (topologia) O Agente de administração também verifica cada um dos serviços de status e relata ao Serviço de coordenação. Esse processo será configurado automaticamente em cada nó do cluster durante a instalação, não é necessária ou possível uma configuração.

O agente de administração também pode ser chamado de _agente de administração do TSM._

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Administration Agent</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O status do processo de  Administration Agent não é visível na página Status. Use a CLI do TSM para exibir o status. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/service_viewstatus.htm" class="xref">Exibir o status de processos do servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registros</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Os logs gerados pelo processo do  Administration Agent são encontrados em <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>tabadminagent</code>. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/logs_loc.htm" class="xref">Locais de arquivo de registro e registros do Tableau Server</a>.</td></tr></tbody></table>

O que acontece quando um processo do Agente de administração falha? Todos os outros processos do Tableau Server em execução no mesmo nó serão exibidos como “indisponíveis” na página de status do TSM. O Tableau Server continuará funcionando conforme esperado, mas não será possível fazer alterações de configuração/topologia no cluster. Os processos do agente de administração com falha serão reiniciados automaticamente, contanto que o próprio computador esteja íntegro. Se o agente de administração não iniciar no nó, você poderá tentar iniciar o serviço manualmente executando o seguinte comando:

`sudo su -l tableau`

`systemctl --user start tabadminagent_0`