---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a35771dbeb125bbbbb05ab9a2bb72afdf5126d78695e3134012aad8b5b9dfea5
title: Serviço nativo VizData do Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server_process_vizdata-native-service.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server_process_vizdata-native-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5e58fa9872b77efd4e7496107501581d32574ae1783235d2ba3cf06a6a8ed332
description: Understand the Tableau Server VizData Native Service.
---
[Pular para o conteúdo principal](#main-content)

# Serviço nativo VizData do Tableau Server

O Serviço nativo VizData é o serviço principal que se comunica com o VizData Service e gerencia a conexão e a sessão da fonte de dados publicada no Tableau Server. O serviço é gerenciado internamente pelo Tableau Server e não pode ser configurado por um administrador. As instâncias do Serviço nativo VizData são configuradas automaticamente em qualquer nó que tenha instâncias do Serviço VizData, com um mapeamento um para um.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> VizData Native Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O status do processo de  VizData Native Service é visível na página Status. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/service_viewstatus.htm" class="xref">Exibir o status de processos do servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registros</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Os logs gerados pelo processo do  VizData Native Service são encontrados em <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizdatanativeservice</code>. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/logs_loc.htm" class="xref">Locais de arquivo de registro e registros do Tableau Server</a>.</td></tr></tbody></table>

Se o Serviço nativo VizData falhar, o processo será reiniciado automaticamente pelo Tableau Server em segundos. Os erros ou problemas são registrados em `nativeapi_vizdatanativeservice_*.txt`.

O `control_vizdatanativeservice_node*.log` contém informações sobre os serviços sendo iniciados e habilitados.

As instâncias do Serviço nativo VizData são automaticamente ampliadas ou reduzidas em cada nó para corresponder ao número de instâncias do Serviço VizData e gerenciadas internamente pelo Tableau. Não há nada que um administrador possa configurar relacionado ao serviço.

Para garantir uma conexão de fonte de dados de publicação saudável, tanto o Serviço VizData quanto o Serviço Nativo VizData devem ser executados em status saudáveis para atender às solicitações. Por padrão, ambos os serviços são adicionados aos nós que têm o Data Server instalado após a atualização ou instalação limpa.