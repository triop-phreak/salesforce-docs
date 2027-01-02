---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5e64b642f3a37d7bae7351672504345256aa58a32db0b995107dcb6b9d30c62f
title: Servidor de dados do Tableau Server
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server-linux/server_process_data-server.md
canonical_url: https://help.tableau.com/v0.0/server-linux/pt-br/server_process_data-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d6c8a8266a73e74c9f2b5e22ddb65429b698390a7a41a0ce8e6d353529c94419
description: Understand the Tableau Server Data Server process for published data sources.
---
[Pular para o conteúdo principal](#main-content)

# Servidor de dados do Tableau Server

O Servidor de dados gerencia conexões com fontes de dados publicadas no Tableau Server. Para tornar o Servidor de dados altamente disponível, configure um ou mais processos do Servidor de dados para executar em vários nós do cluster.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Data Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O status do processo de  Data Server é visível na página Status. Para obter mais informações, consulte <a href="https://help.tableau.com/v0.0/server-linux/pt-br/service_viewstatus.htm" class="xref">Exibir o status de processos do servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registros</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Os logs gerados pelo processo do  Data Server são encontrados em <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>dataserver</code>. Para obter mais informações, consulte <a href="https://help.tableau.com/v0.0/server-linux/pt-br/logs_loc.htm" class="xref">Locais de arquivo de registro e registros do Tableau Server</a>.</td></tr></tbody></table>

O que acontece quando ocorre uma falha em um processo do Servidor de dados? Ocorrerá falha nas consultas executadas pelo processo do Servidor de dados, resultando em falha de renderização da exibição, atualização de extração ou alerta. As solicitações subsequentes, incluindo uma nova tentativa da operação com falha, devem ser bem-sucedidas desde que um Servidor de dados funcionando esteja disponível para aceitar as solicitações reencaminhadas.

O Tableau Server não depende do Servidor de dados para funcionar, no entanto, sem um em execução, as pastas de trabalho no servidor perdem a capacidade de consultar ou se conectar a fontes de dados publicadas. Qualquer exibição que não use o Servidor de dados para nenhuma de suas fontes de dados ainda funcionará corretamente.