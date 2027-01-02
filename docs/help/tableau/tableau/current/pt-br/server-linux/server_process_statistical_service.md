---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d3d9c6104d19e1bdd22e62360cef9b4db75bcabc960b5a186e5ea83d6e327ea8
title: Tableau Statistical Service
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server_process_statistical_service.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server_process_statistical_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3a28946ce7230b2eb2b59dcb6fa05ae9cce6a49b58d0019cba1d703233984f4f
description: Understand the retired Tableau Statistical Service for Explain Data.
---
[Pular para o conteúdo principal](#main-content)

# Tableau Statistical Service

O Tableau Statistical Service gerencia o mecanismo estatístico por trás do Explique os dados e das funções de modelagem preditiva emTableau Server . Este serviço está disponível no Tableau Server 2022.1 até 2023.1.x.

**Observação:** o Serviço Estatístico foi descontinuado na versão 2023.3.0 e não aparece mais na página de status ou na saída do comando tsm status.

## Configuração do servidor

O Tableau Statistical Service é instalado automaticamente em qualquer nó em que o VizQL esteja instalado.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Tableau Statistical Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O status do processo  Tableau Statistical Service é visível na Página de status e pode ser acessado usando a CLI TSM para visualizar. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/service_viewstatus.htm" class="xref">Exibir o status de processos do servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registros</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Os logs gerados pelo processo do  Tableau Statistical Service são encontrados em <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>statsservice</code>. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/logs_loc.htm" class="xref">Locais de arquivo de registro e registros do Tableau Server</a>.</td></tr></tbody></table>

## Impacto se o Tableau Statistical Service falhar

Se o Tableau Statistical Service parar de funcionar, os dados de explicação ficarão indisponíveis e as exibições que contêm cálculos com funções preditivas MODEL\_PERCENTILE e MODEL\_QUANTILE não serão renderizadas.

## Desempenho

Se houver maior uso de dados de explicação ou funções de modelagem preditiva no Tableau Server, você poderá se beneficiar da instalação de instâncias adicionais do Tableau Statistical Service em nós que executam o VizQL. Para obter mais informações sobre como configurar a topologia de um nó do Tableau Server, consulte [Configurar nós](https://help.tableau.com/current/server-linux/pt-br/config_nodes.htm).

## Arquivos de registro

O Statistical Service cria dois conjuntos de arquivos de registro:

- `control_statsservice*.log`: esses registros conterão informações sobre a inicialização e ativação do serviço.
- `stdout_statsservice_*.log`: esses registros conterão informações sobre status e erros.

Para obter mais informações, consulte [Locais de arquivo de registro e registros do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/logs_loc.htm).