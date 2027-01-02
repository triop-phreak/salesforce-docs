---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d666f64732bcfb3af3c3041fd729c91b70dec5da72f29379eefc39fb86e87c79
title: Index and Search Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server_process_index-and-search.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server_process_index-and-search.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e64cc096631ea2686ebd8a4ba86ed3c6797d04aeaaba4609ff127c0e6cdb5bdf
description: Understand the Tableau Server Index and Search Server process based on OpenSearch.
---
[Pular para o conteúdo principal](#main-content)

# Index and Search Server

O processo do Index and Search Server do Tableau Server, baseado no OpenSearch, lida com pesquisa, filtro, recuperação e exibição rápidas de metadados de conteúdo em seu site do Tableau Server. A partir da versão 2023.3 do Tableau Server, o Index and Search Server substitui completamente o processo de pesquisa e navegação.

## Configuração do servidor

O Index and Search Server é instalado automaticamente no nó inicial.

### Configuração em vários nós

Para configurar o Index and Search Server para alta disponibilidade, configure o processo em vários nós. Recomendamos que você configure um número ímpar de instâncias do Index and Search Server. Em clusters do Tableau Server com 3 ou mais nós, você deve configurar o Index and Search Server em pelo menos três nós diferentes.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Index and Search Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O status do   Index and Search Server é visível na Página de status e pode ser acessado usando a CLI TSM para visualizar. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/service_viewstatus.htm" class="xref">Exibir o status de processos do servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registros</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Registros gerados por  Index and Search Server são encontrados em <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>indexandsearchserver</code>. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/logs_loc.htm" class="xref">Locais de arquivo de registro e registros do Tableau Server</a>.</td></tr></tbody></table>

**O que acontece quando o Index and Search Server falha?**

Se o Index and Search Server falhar, os usuários ainda poderão fazer logon no Tableau Server, mas os diferentes tipos de conteúdo (pastas de trabalho, projetos, fontes de dados e exibições, por exemplo) não aparecerão na página inicial, na barra de pesquisa ou na página Explorar. As pastas de trabalho e visualizações existentes ainda devem estar acessíveis e totalmente funcionais se acessadas em uma URL marcada. O conteúdo não está realmente ausente. Em vez disso, o conteúdo não está sendo retornado nos resultados da pesquisa; ele será exibido novamente após a reinicialização do Index and Search Server. Um Index and Search Server é reiniciado automaticamente; desde que o computador não tenha problemas, o serviço será reiniciado.

Se mais de um Index and Search Server estiver configurado e em execução em vários nós quando a falha ocorrer, as solicitações feitas a um Index and Search Server com falha também falharão, mas as solicitações subsequentes serão roteadas para instâncias funcionais do Index and Search Server. Cada instância do Index and Search Server indexa todos os nós do cluster, portanto, enquanto uma instância do Index and Search Server estiver em execução, os resultados ainda serão retornados em todos os nós.

## Ajuste de desempenho

O tamanho da pilha do Index and Search Server pode ser configurado usando o comando `tsm set configuration` com a opção `indexandsearchserver.vmopts`. Para obter mais informações, consulte [indexandsearchserver.vmopts](https://help.tableau.com/current/server-linux/pt-br/cli_configuration-set_tsm.htm#indexandsearchserver)

## Reindexação

Durante a restauração, o processo de restauração iniciará uma reindexação completa do conteúdo e dos ativos externos gerenciados pelo Tableau Server. O processo de reindexação consome recursos de CPU que podem ser perceptíveis durante o backup e restauração.