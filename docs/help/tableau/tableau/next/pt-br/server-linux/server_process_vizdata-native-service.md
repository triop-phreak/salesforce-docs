---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3945b12b9e33feaa4d3ebac71759e30dfd7e446b13159e0045ad003de04c2f87
title: Serviço nativo VizData do Tableau Server
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server-linux/server_process_vizdata-native-service.md
canonical_url: https://help.tableau.com/v0.0/server-linux/pt-br/server_process_vizdata-native-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c3230ea0d3ab13ddaab7bc92737acaab8346f3abcedab2ed5a31fa38d54d726a
description: Understand the Tableau Server VizData Native Service.
---
[Pular para o conteúdo principal](#main-content)

# Serviço nativo VizData do Tableau Server

O Serviço nativo VizData é o serviço principal que se comunica com o VizData Service e gerencia a conexão e a sessão da fonte de dados publicada no Tableau Server. O serviço é gerenciado internamente pelo Tableau Server e não pode ser configurado por um administrador. As instâncias do Serviço nativo VizData são configuradas automaticamente em qualquer nó que tenha instâncias do Serviço VizData, com um mapeamento um para um.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> VizData Native Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O status do processo de  VizData Native Service é visível na página Status. Para obter mais informações, consulte <a href="https://help.tableau.com/v0.0/server-linux/pt-br/service_viewstatus.htm" class="xref">Exibir o status de processos do servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registros</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Os logs gerados pelo processo do  VizData Native Service são encontrados em <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizdatanativeservice</code>. Para obter mais informações, consulte <a href="https://help.tableau.com/v0.0/server-linux/pt-br/logs_loc.htm" class="xref">Locais de arquivo de registro e registros do Tableau Server</a>.</td></tr></tbody></table>

Se o Serviço nativo VizData falhar, o processo será reiniciado automaticamente pelo Tableau Server em segundos. Os erros ou problemas são registrados em `nativeapi_vizdatanativeservice_*.txt`.

O `control_vizdatanativeservice_node*.log` contém informações sobre os serviços sendo iniciados e habilitados.

As instâncias do Serviço nativo VizData são automaticamente ampliadas ou reduzidas em cada nó para corresponder ao número de instâncias do Serviço VizData e gerenciadas internamente pelo Tableau. Não há nada que um administrador possa configurar relacionado ao serviço.

Para garantir uma conexão de fonte de dados de publicação saudável, tanto o Serviço VizData quanto o Serviço Nativo VizData devem ser executados em status saudáveis para atender às solicitações. Por padrão, ambos os serviços são adicionados aos nós que têm o Data Server instalado após a atualização ou instalação limpa.