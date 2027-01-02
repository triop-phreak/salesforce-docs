---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cdb3c2bf3c2013c3c3c2c6c678da50e7ccffc16a92d78dbda0fe7b5986a528e0
title: Serviço de Insights
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/server_process_insights.md
canonical_url: https://help.tableau.com/current/server/pt-br/server_process_insights.htm
source_site: help.tableau.com
content_type: documentation
content_hash: def699d484a39218abe487b6371414a463ca8f013c996728315c4ffd62c72995
description: Understand the Tableau Server Index and Search Server process based on OpenSearch.
---
[Pular para o conteúdo principal](#main-content)

# Serviço de Insights

**Versão:** adicionado na versão 2026.3.0

O Serviço de Insights oferece compatibilidade com insights do Tableau em Tableau Server.Gera informações ao consultar dados por meio do VizQL Data Service (Headless BI).No Tableau Server, é usado pelo recurso Insights do Tableau Agent em painéis.Funciona em conjunto com o Serviço de Série Temporal, que deve ser executado no mesmo nó.

O Serviço de Insights estará disponível se houver uma licença do Server+.O VizQL Data Service também deve ser implantado.

## Configuração do servidor

O Serviço de Insights é instalado automaticamente no nó inicial.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Insights Service (<code>insightsservice</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O status do   Insights Service é visível na Página de status e pode ser acessado usando a CLI TSM para visualizar.Para obter mais informações, consulte <a href="https://help.tableau.com/current/server/pt-br/service_viewstatus.htm" class="xref">Exibir o status de processos do servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registros</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Registros gerados por  Insights Service  são encontrados em <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>insightsservice</code>.Para obter mais informações, consulte <a href="https://help.tableau.com/current/server/pt-br/logs_loc.htm" class="xref">Locais de arquivo de registro e registros do Tableau Server</a>.O arquivo de registro é chamado insightsservice_&lt;nodeid&gt;.log e rotaciona em 100 MB, mantendo cinco backups</td></tr></tbody></table>

## Impacto se o Serviço Insights falhar

Se o serviço parar inesperadamente, Tableau Server o reiniciará automaticamente.Se falhar mais de três vezes em 60 segundos, será desativado e não será reiniciado automaticamente.Um processo que ainda está em execução, mas parou de responder, não é reiniciado automaticamente.Enquanto o serviço estiver inativo, apenas os insights estão indisponíveis; o restante do Tableau Server continua funcionando, embora o `tsm status` mostre o Serviço de Insights como não em execução.As solicitações que estavam em andamento quando ocorreu a falha retornam um erro e não são repetidas.

## Topologia e configuração

O Serviço de Insights tem os seguintes requisitos de topologia:

- Exigido no mesmo nó: todo nó que executa o Serviço de Insights também deve executar o Serviço de Série Temporal (`timeseriesservice`) e o VizQL Data Service (`vizqldataservice`).O VizQL Data Service, por sua vez, requer o Serviço VizData (`vizdataservice`) nesse nó.O TSM impõe isso ao alterar a topologia e adiciona automaticamente um serviço obrigatório ausente.

- Colocalização recomendada: nenhum serviço adicional além dos exigidos acima.
- Não deve compartilhar um nó com: sem restrições.
- Número de instâncias: por padrão, uma instância é executada no nó inicial (na atualização, ela é adicionada ao primeiro nó que executa o VizQL Data Service).O serviço é opcional e oferece compatibilidade com várias instâncias; aplica-se o limite padrão de 8 instâncias de um processo por nó.

## Alta disponibilidade

O Serviço de Insights padrão é uma instância única, em execução no nó inicial.Para tornar o Serviço de Insights altamente disponível, configure uma instância em cada um de pelo menos dois nós.Cada um desses nós também deve executar o Serviço de Série Temporal, o VizQL Data Service e o Serviço VizData.

Recomendamos adicionar instâncias em nós adicionais em vez de executar várias instâncias em um nó.

Se vários processos do Serviço de Insights estiverem em execução, a falha de um único processo não afetará as outras instâncias, e novas solicitações poderão ser roteadas para as instâncias íntegras restantes.As solicitações que estavam em andamento na instância com falha retornam um erro e não são repetidas.

## Recomendações de desempenho e escala

O Serviço de Insights é leve e não tem configurações de ajuste do administrador. O fator limitante é a CPU do VizQL Server, não o Serviço de Insights.Se os insights estiverem lentos, monitore e escalone a capacidade do VizQL Server e do VizQL Data Service antes de adicionar instâncias do Serviço de Insights.