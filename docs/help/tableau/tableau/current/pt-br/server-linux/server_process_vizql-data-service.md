---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 27b9ae4fea0d18f9c41efaa52ccce85a9bbfbd5da6223c873b944cc4eb5c83e8
title: VizQL Data Service do Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server_process_vizql-data-service.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server_process_vizql-data-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a6a7203f715c3cc821cc376d6ec1b181e6d3ef83b61938900a2762c5cf49413
description: Understand the Tableau Server VizQL Data Service (VDS) API.
---
[Pular para o conteúdo principal](#main-content)

# VizQL Data Service do Tableau Server

O VizQL Data Service (VDS) é uma API que permite acessar fontes de dados publicadas no Tableau por meio de consultas programáticas em vez de visualizações.

Para tornar o VizQL Data Service altamente disponível, configure um ou mais processos do VizQL Data Service para serem executados em vários nós do cluster.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">VizQL Data Service</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O status do processo de VizQL Data Service é visível na Página de status, a menos que o serviço tenha sido desabilitado. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/service_viewstatus.htm" class="xref">Exibir o status de processos do servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registros</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Os logs gerados pelo processo do VizQL Data Service são encontrados em <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizqldataservice</code>. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/logs_loc.htm" class="xref">Locais de arquivo de registro e registros do Tableau Server</a>.</td></tr></tbody></table>

O que acontece quando ocorre uma falha em um processo do VizQL Data Service? Consultas executadas por meio do processo do VizQL Data Service falharão, resultando na perda de acesso direto de todas as consultas programáticas às fontes de dados publicadas em aplicativos do cliente, fluxos de trabalho automatizados, etc. A interface do usuário do Tableau Server e a criação de visualizações não dependem do VizQL Data Service para funcionar.

O processo padrão do VizQL Data Service em execução em um nó é um. Alta disponibilidade requer a configuração de instâncias redundantes do VizQL Data Service e do VizData Service. Se vários processos do VizQL Data Service estiverem em execução, a falha de um processo único resultará na falha de quaisquer consultas e na perda de dados da consulta no momento da falha. Quaisquer solicitações futuras serão reencaminhadas para os outros processos do VizQL Data Service em funcionamento no cluster do Tableau Server.