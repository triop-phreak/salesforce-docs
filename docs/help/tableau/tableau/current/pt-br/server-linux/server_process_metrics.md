---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 178aff71db535a60021d51f635e13c7e184f94b5509835dd61da8f34b7b1d7c4
title: Serviço Métricas do Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server_process_metrics.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server_process_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 38537532219df4e20e05b53e50234039a68353ea9204996d3b263f9600b79548
description: Understand the retired Tableau Server Metrics Service.
---
[Pular para o conteúdo principal](#main-content)

# Serviço Métricas do Tableau Server

**Descontinuação do recurso de métricas herdado**

O recurso de métricas herdado do Tableau foi descontinuado no Tableau Cloud em fevereiro de 2024 e no Tableau Server versão 2024.2. Em outubro de 2023, o Tableau descontinuou a habilidade de inserir métricas herdadas no Tableau Cloud e no Tableau Server versão 2023.3. Com o Tableau Pulse, desenvolvemos uma experiência aprimorada para monitorar métricas e fazer perguntas sobre seus dados. Para obter mais informações, veja [Criar métricas com o Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm) para conhecer a nova experiência e [Criar e solucionar problemas de métricas (descontinuado)](https://help.tableau.com/current/online/pt-br/metrics_create.htm) para o recurso descontinuado.

O serviço Métricas é responsável pela leitura e gravação de dados métricos no Tableau Server. Ele é necessário para que Métricas funcionem corretamente. Para tornar o Serviço Métricas altamente disponível, configure uma ou mais instâncias do serviço em vários nós do cluster. Recomendamos configurar pelo menos uma instância em cada nó em execução no Servidor de aplicativos (VizPortal).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Metrics Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O status do Metrics Service fica visível na Página de status e na linha de comando do TSM, usando o comando <code>tsm status -v</code>. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/service_viewstatus.htm" class="xref">Exibir o status de processos do servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registros</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Os logs gerados pelo processo do  Metrics Service são encontrados em <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>metrics</code>. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/logs_loc.htm" class="xref">Locais de arquivo de registro e registros do Tableau Server</a>.</td></tr></tbody></table>

## Impacto se o Serviço Métricas falhar

O Serviço Métricas é necessário para que as métricas funcionem corretamente no Tableau Server. Para minimizar problemas, instale várias instâncias do serviço na instalação do servidor. Se tiver uma instância de nó único do Tableau Server, configure pelo menos duas instâncias do serviço no nó. Se o Serviço Métricas parar de funcionar, todas as solicitações de métricas em andamento falharão. As solicitações subsequentes são encaminhadas para uma instância íntegra do serviço.

## Serviço Métricas em um cluster de vários nós

O Serviço Métricas é necessário para que as métricas funcionem corretamente no Tableau Server. Para minimizar problemas, instale várias instâncias do serviço na instalação do servidor. Em instalações de vários nós, recomendamos configurar pelo menos uma instância do Serviço Métricas em cada nó em execução no Servidor de aplicativos (VizPortal). Isso fornece redundância e desempenho máximo.

## Arquivos de registro do Serviço Métricas

O Serviço Métricas cria dois conjuntos de arquivos de registro:

- `control-metrics*.log`. Esses registros conterão informações sobre a inicialização e ativação do serviço.
- `metrics_*.log`. Os erros ou problemas são registrados aqui.

Para obter mais informações, consulte [Instantâneos do arquivo de log (Arquivar logs)](https://help.tableau.com/current/server-linux/pt-br/logs_archive.htm).