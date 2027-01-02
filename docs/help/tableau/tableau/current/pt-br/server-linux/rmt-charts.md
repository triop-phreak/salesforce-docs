---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 52714bc04c7164c60ccec079ba822d594c29d29166bb5fa652fd0d2695f4ca0b
title: Monitore o desempenho do Tableau Server com a Resource Monitoring Tool do Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/rmt-charts.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/rmt-charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c522ea59b7593cc51c4bb8ce4969c400eeb2407033d4035296b797d12c517d1d
description: Monitor Tableau Server performance using prebuilt and custom RMT charts.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Monitore o desempenho do Tableau Server com a Resource Monitoring Tool do Tableau

O Resource Monitoring Tool do Tableau torna mais fácil detectar e resolver problemas de integridade e desempenho nos ambientes do Tableau Server. Uma instância da Resource Monitoring Tool pode fornecer uma única interface unificada para que os administradores monitorem vários Tableau Servers.

O Resource Monitoring Tool consiste em dois componentes:

- Agente, que coleta o uso de recursos e o registro de desempenho de interações no Tableau Server.
- Servidor RMT, que agrega e exibe esses dados de desempenho na forma de gráficos em uma interface da web.

O Resource Monitoring Tool pode não ser capaz de fornecer informações para processos do Tableau Server que são externos:

- Repositório externo: o status do processo não é monitorado e não está incluído nos gráficos
- Armazenamento de arquivo externo: o status do processo não é monitorado e as informações de tamanho do arquivo de extração não são rastreadas. A falha de extração e o tempo necessário para concluir ainda estão disponíveis.
- Gateway externo: o status do processo não é monitorado e não está incluído nos gráficos.

## Gráficos pré-criados

A interface da Web do RMT Server tem painéis e gráficos integrados que podem ser usados para identificar gargalos e problemas de desempenho. Esses gráficos e métricas integrados podem ser encontrados nas páginas **Desempenho**, **Atividade** e **Conteúdo**. Você também pode configurar alertas (chamados de **incidentes**) para relatar valores discrepantes ou comportamento incomum com base nos limites que você configurar.

Aqui está uma lista completa de recursos que o Resource Monitoring Tool oferece para ajudar a monitorar seu Tableau Server:

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Recurso</th><th>Componente</th><th>Onde encontrar no RMT Server</th></tr></thead><tbody><tr><td><a href="https://help.tableau.com/current/server-linux/pt-br/rmt-incidents-index-incidents.htm">Configurar incidentes/alertas</a></td><td><ul><li>Recursos de hardware no nível do nó e do processo do Tableau Server.</li><li>Tempos de carregamento da exibição.</li><li>Tempos de consulta.</li><li>Eventos de inatividade de nó do Tableau Server.</li></ul></td><td><p><b>Administrador</b> -&gt; <b>Ambientes</b> -&gt; <b>Editar ambiente</b> -&gt; guias <b>Incidentes</b> ou <b>Notificações</b>.</p><ul><li><p>Use a guia <b>Incidentes</b> para configurar os limites do incidente.</p></li><li>Use a guia <b>Notificações</b> para configurar quando e como deseja receber notificações.</li></ul></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/pt-br/rmt-performance-charts.htm">Recursos de hardware</a></td><td><ul><li>CPU</li><li>Memória</li><li>Disco</li><li>Rede</li></ul></td><td><p>Para uma visualização de alto nível, vá para <b>Desempenho</b> -&gt; <b>Selecionar ambiente</b> -&gt; <b>Ambiente</b></p><p>Para uma visão mais detalhada, vá para <b>Desempenho</b> -&gt; <b>Selecionar ambiente</b> -&gt; <b>Servidores</b></p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/pt-br/rmt-performance-charts.htm">Uso do Tableau Server</a></td><td><ul><li>Usuários simultâneos</li><li>Tempos de carregamento de visualização agregada em todo o servidor</li><li>Tarefas em segundo plano<ul><li>Duração, estado e erros detalhados para tarefas com falha.</li><li>Trechos de registro para tarefas com falha.</li></ul></li><li>Detalhes de consulta<ul><li>Duração, estado e texto de consulta para consultas demoradas ou caras.</li></ul></li><li>Informações de registro para:<ul><li>Tempos de carregamento da exibição individual.</li><li>Informações da sessão Vizql.</li><li>Duração dos eventos durante o carregamento de visualizações.</li><li>Texto de consulta, tempo de carregamento e número de linhas retornadas</li><li>Tarefas em segundo plano e tempos de execução.</li></ul></li></ul></td><td><p>A maioria dessas informações está na guia <b>Ambiente</b> do painel de desempenho.</p><p><b>Desempenho</b> -&gt; <b>Selecionar ambiente</b> -&gt; <b>Ambiente</b></p><p>Para ver os detalhes da consulta, vá para <b>Atividade</b> -&gt; <b>Consultas de dados</b> e selecione uma consulta para obter mais detalhes.</p><p>Para ver as informações do log, vá para <b>Atividade</b> -&gt; e faça uma seleção na lista para ver mais detalhes.</p></td></tr></tbody></table>

## Gráficos personalizados

Você também pode baixar os dados usados para criar os gráficos pré-construídos e explorá-los ainda mais no Tableau. Para obter mais informações, consulte [Explorar dados de monitoramento usando arquivos de fonte de dados do Tableau](https://help.tableau.com/current/server-linux/pt-br/rmt-tds-files.htm).

## Quem pode fazer isso

Qualquer usuário da Resource Monitoring Tool pode visualizar os gráficos.

## Outros artigos nesta seção