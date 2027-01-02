---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f1d37f5ca028d743b5b19dff851a6a24e50aa37066cf98d00f9f551c8eb89bdb
title: Time Series Service
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server_process_timeseries.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server_process_timeseries.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 077bd7e31ac86117d7b11b87143fa51d379ad8d19601407a9b2cf3b3a9e0e509
description: Understand the Tableau Server Index and Search Server process based on OpenSearch.
---
[Pular para o conteúdo principal](#main-content)

# Time Series Service

**Versão:** adicionado na versão 2026.3.0

O Time Series Service oferece compatibilidade com informações do Tableau em Tableau Server.Gera informações ao consultar dados por meio do VizQL Data Service (Headless BI).No Tableau Server, é usado pelo recurso Insights do Tableau Agent em painéis.Funciona em conjunto com o Serviço de Insights, que deve ser executado no mesmo nó.

O Time Series Service estará disponível se houver uma licença Server+.O VizQL Data Service também deve ser implantado.

## Configuração do servidor

O Time Series Service é instalado automaticamente no nó inicial.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Time Series Service (<code>timeseriesservice</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O status do  Time Series Service é visível na Página de status e pode ser acessado usando a CLI TSM para visualizar.Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/service_viewstatus.htm" class="xref">Exibir o status de processos do servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registros</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Registros gerados por  Time Series Service são encontrados em <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>timeseriesservice</code>.Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/logs_loc.htm" class="xref">Locais de arquivo de registro e registros do Tableau Server</a>.O arquivo de registro é chamado timeseriesservice_&lt;nodeid&gt;.log e rotaciona em 100 MB, mantendo cinco backups</td></tr></tbody></table>

## O que acontece se o Time Series Service falhar?

Se o serviço parar inesperadamente, Tableau Server o reiniciará automaticamente.Se falhar mais de três vezes em 60 segundos, será desativado e não será reiniciado automaticamente.Um processo que ainda está em execução, mas parou de responder, não é reiniciado automaticamente.Enquanto o serviço estiver inativo, apenas os insights estarão indisponíveis; o restante de Tableau Server continua funcionando, embora o `tsm status` mostre o Time Series Service como não em execução.As solicitações que estavam em andamento quando ocorreu a falha retornam um erro e não são repetidas.

## Topologia e configuração

O Time Series Service tem os seguintes requisitos de topologia:

- Exigido no mesmo nó: cada nó que executa o Serviço de Insights também deve executar o Serviço de Insights (insightsservice) e o VizQL Data Service (vizqldataservice).O VizQL Data Service, por sua vez, requer o Serviço VizData (vizdataservice) nesse nó.O TSM impõe isso ao alterar a topologia e adiciona automaticamente um serviço obrigatório ausente.

- Colocalização recomendada: nenhum serviço adicional além dos exigidos acima.
- Não deve compartilhar um nó com: sem restrições.
- Número de instâncias: por padrão, uma instância é executada no nó inicial (na atualização, ela é adicionada ao primeiro nó que executa o VizQL Data Service).O serviço é opcional e oferece compatibilidade com várias instâncias; aplica-se o limite padrão de 8 instâncias de um processo por nó.

## Alta disponibilidade

O Time Series Service padrão é uma única instância, em execução no nó inicial.Para tornar o Time Series Service altamente disponível, configure uma instância em cada um de pelo menos dois nós.Cada um desses nós também deve executar o Serviço de Insights, o VizQL Data Service e o Serviço VizData.

Recomendamos adicionar instâncias em nós adicionais em vez de executar várias instâncias em um nó.

Se vários processos do Time Series Service estiverem em execução, a falha de um único processo não afetará as outras instâncias, e novas solicitações poderão ser roteadas para as instâncias íntegras restantes.As solicitações que estavam em andamento na instância com falha retornam um erro e não são repetidas.

## Recomendações de desempenho e escala

O Time Series Service é leve e não tem configurações de ajuste do administrador. O fator limitante é a CPU do VizQL Server, não o Time Series Service.Se os insights estiverem lentos, monitore e escalone a capacidade do VizQL Server e do VizQL Data Service antes de adicionar instâncias do Time Series Service.