---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1a193800b6b14619ea51d826285654041d9c0098b7208b870e3a102f48be5998
title: Serviço de exploração do conteúdo do Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/server_process_content-exploration.md
canonical_url: https://help.tableau.com/current/server/pt-br/server_process_content-exploration.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d1897e3f85aef49a88e816cc1c625f9f7a9d642bafffe71d749cb9331288cdcd
description: Understand the Tableau Server Content Exploration Service for indexing content.
---
[Pular para o conteúdo principal](#main-content)

# Serviço de exploração do conteúdo do Tableau Server

O Serviço de Exploração de Conteúdo do Tableau Server amplia os recursos do processo de Pesquisa e Procura e é responsável pela indexação de todo o conteúdo no Tableau Server. Esse serviço está disponível no Tableau Server 2021.1, e versões posteriores, e necessário para pesquisar e navegar em ativos externos, como bancos de dados e tabelas. Bancos de dados e tabelas só estão disponíveis se você tiver o [Tableau Catalog](https://help.tableau.com/current/server/pt-br/dm_catalog_enable.htm)ativado.

O serviço de exploração de conteúdo é aplicável à pesquisa rápida e filtrada. Ele não é baseado em SOLR, mas depende de Elastic Search para executar suas funções.

## Configuração do servidor

O Serviço de exploração do conteúdo é instalado automaticamente no nó inicial.

### Configuração em vários nós

Para alta disponibilidade e melhor desempenho, recomendamos que você instale pelo menos uma instância do Serviço de exploração de conteúdo em cada nó que está executando o Servidor de Aplicativos.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Content Exploration Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O status do  Content Exploration Service é visível na Página de status e pode ser acessado usando a CLI TSM para visualizar. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server/pt-br/service_viewstatus.htm" class="xref">Exibir o status de processos do servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registros</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Registros gerados por  Content Exploration Service  são encontrados em <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>contentexploration</code>. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server/pt-br/logs_loc.htm" class="xref">Locais de arquivo de registro e registros do Tableau Server</a>.</td></tr></tbody></table>

**O que acontece quando o Serviço de exploração de conteúdo falha?**

Se o Serviço de exploração de conteúdo parar de funcionar, qualquer solicitação de pesquisa para o tipo de conteúdo que ele fornece não apareceria nos resultados da pesquisa. Se várias instâncias do serviço forem instaladas, as solicitações subsequentes serão roteadas para uma instância íntegra.

Um serviço de Exploração de conteúdo é reiniciado automaticamente; desde que o computador não tenha problemas, o processo do Servidor cache será reiniciado.

## Ajuste de desempenho

O Serviço de exploração de conteúdo tem a capacidade de escalar conforme necessário, mas com base na memória disponível no nó. No entanto, há uma alocação de memória definida por padrão, que determina a quantidade máxima de memória que pode ser usada pelo serviço. Embora não seja normalmente recomendado que você altere essa configuração se estiver vendo problemas de desempenho devido à alocação de memória insuficiente, poderá executar os seguintes comandos para alterar a configuração máxima de alocação de memória.

Primeiro, recupere a alocação máxima de memória atual executando o seguinte comando:

`tsm configuration get -k contentexploration.vmopts`

Execute o seguinte comando set para alterar a alocação máxima de memória atualizando o valor -Xmx e aplicando as alterações pendentes. Não altere outra opção:

tsm configuration set -k contentexploration.vmopts -v "-Xmx**<new value>**m -XX:+ExitOnOutOfMemoryError -Dspring.profiles.active=monolith"

Por exemplo:

tsm configuration set -k contentexploration.vmopts -v "-Xmx**1024**m -XX:+ExitOnOutOfMemoryError -Dspring.profiles.active=monolith"

`tsm pending-changes apply`

## Arquivos de registro

O Serviço de exploração de conteúdo cria dois conjuntos de arquivos de registro:

- `control_contentexploration*.log`: esses registros conterão informações sobre a inicialização e ativação do serviço.
- `contentexploration_*.log`: os erros ou problemas são registrados aqui.

Para obter mais informações, consulte [Locais de arquivo de registro e registros do Tableau Server](https://help.tableau.com/current/server/pt-br/logs_loc.htm).

## Precisão da pesquisa

Existem algumas maneiras de o Serviço de exploração de conteúdo ser usado para garantir que o conteúdo pesquisável fique atualizado:

- Sempre que o conteúdo gerenciado pelo Tableau Server ou pelo Tableau Cloud é modificado, incluindo permissões, o serviço de exploração de conteúdo reindexa os documentos relevantes para manter os índices de pesquisa atualizados.
- Uma tarefa de processador em segundo plano gerada pelo sistema que valida periodicamente se todo o conteúdo está sincronizado corretamente e reindexa quaisquer discrepâncias encontradas.

## Reindexação

Durante a restauração, o processo de restauração iniciará uma reindexação completa do conteúdo e dos ativos externos gerenciados pelo Tableau Server. O processo de reindexação consome recursos de CPU que podem ser perceptíveis durante o backup e restauração.