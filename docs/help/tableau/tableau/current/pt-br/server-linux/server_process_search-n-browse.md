---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 81c5585cfcf535efa0f0fff03e9a75ca91b9e62818fa477c84869d9739b80e0e
title: Pesquisa e navegação no Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server_process_search-n-browse.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server_process_search-n-browse.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6bcc3aa1a25bb62345d27897aa5ce116c6c8a5dbda8d455b1eed1c6ee799a341
description: Understand the retired Tableau Server Search and Browse process.
---
[Pular para o conteúdo principal](#main-content)

# Pesquisa e navegação no Tableau Server

**Observação:** a partir da versão 2023.3, Pesquisar e navegar foi descontinuado (não está mais instalado). Ele foi substituído pelo [Index and Search Server](https://help.tableau.com/current/server-linux/pt-br/server_process_index-and-search.htm).  
  
A partir da versão 2022.3, Pesquisar e navegar está obsoleto (instalado, mas não é mais usado pelo Tableau Server). Se estiver executando o Tableau Server versão 2022.3 ou 2023.1, você _não deve configurar mais de uma instância de Pesquisar e Navegar_ para qualquer instalação. Em casos raros, configurar mais de uma instância pode resultar em problemas de estabilidade.

O processo de Pesquisa e navegação, com base no Apache SOLR (no Tableau Server versão 2020.4 e em versões anteriores), e também conhecido como searchserver, controla a pesquisa rápida, o filtro, a recuperação e a exibição de metadados de conteúdo do site do Tableau Server. Para configurar alta disponibilidade para o processo de Pesquisa e Navegação, configure o processo em vários nós. A partir da versão 2021.1 do Tableau Server, a funcionalidade do processo de Pesquisa e Navegação é aprimorada pelo Serviço de exploração de conteúdo. Para obter mais informações, consulte [Serviço de exploração do conteúdo do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/server_process_content-exploration.htm).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Search &amp; Browse</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O status do processo de  Search &amp; Browse é visível na página Status. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/service_viewstatus.htm" class="xref">Exibir o status de processos do servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registros</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Os logs gerados pelo processo do  Search &amp; Browse são encontrados em <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>searchserver</code>. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/logs_loc.htm" class="xref">Locais de arquivo de registro e registros do Tableau Server</a>.</td></tr></tbody></table>

O que acontece quando ocorre uma falha em um processo de Pesquisa e navegação? Os usuários ainda podem entrar no Tableau Server, mas o conteúdo da pasta de trabalho parecerá ausente. O conteúdo não está realmente ausente. Em vez disso, o conteúdo não está sendo retornado nos resultados da pesquisa; ele será exibido novamente após a reinicialização do processo de Pesquisa e navegação.

Se mais de um processo de Pesquisa e navegação for configurado e executado em vários nós quando a falha ocorrer, também ocorrerá falha nas solicitações feitas em um processo de Pesquisa e navegação com falha, mas as solicitações subsequentes serão encaminhadas para os processos de Pesquisa e navegação em funcionamento. Cada processo de Pesquisa e navegação é indexado em todos os nós do cluster, portanto, se todos os processos de Pesquisa e navegação falharem, os resultados ainda serão retornados em todos os nós.

## Ajuste do processo de Pesquisa e navegação

Existem várias maneiras de alterar o funcionamento do processo de Pesquisa e navegação no Tableau Server. Na maioria dos casos, você não precisa mudar nada, mas estas são algumas alterações de configuração que você pode fazer.

### Memória máxima da pilha de Pesquisa e navegação

É possível configurar as opções de Pesquisa e navegação usando a chave de configuração `searchserver.javamemopts`. A configuração mais importante que pode ser realizada é a que controla o tamanho da memória máxima da pilha e é especificada pela opção `-Xmx`. Por padrão, isso é definido pelo Tableau com base na memória física disponível para o nó do servidor que executa o serviço de Pesquisa e navegação. O valor deve ser definido o mais alto possível, com base na memória física disponível e no uso da memória, mas não deve ser superior a 24 GB.

Ao alterar o volume de memória máxima, você precisa levar em conta quaisquer outros serviços no sistema. Se você estiver com pouca memória no computador que executa o Tableau Server, deve considerar adicionar mais memória ou reduzir a topologia na máquina. Se você estiver executando a Pesquisa e navegação em um nó com poucos outros processos ou com grande volume de memória física, pode considerar aumentar o volume usado pelo serviço de pesquisa. Se você estiver executando a Pesquisa e navegação em um nó com um número de processos maior do que o padrão, deve considerar diminuir a alocação de memória máxima da pilha para evitar que o serviço tente usar mais memória do que está disponível.

#### Alocações de memória máxima da pilha padrão

A tabela abaixo mostra o volume _padrão_ de memória da pilha que o Tableau aloca para Pesquisa e navegação em um nó de servidor, com base na memória disponível:

| Memória do sistema | Memória da pilha SOLR |
| --- | --- |
| <= 16 GB | 1 GB |
| <= 32 GB | 2 GB |
| <= 64 GB | 4 GB |
| <= 128 GB | 8 GB |
| \> 128 GB | 16 GB |

Para alterar o valor de memória máxima da pilha, defina o valor `-Xmx` de `searchserver.javamemopts` usando o comando `tsm configuration set`.

Primeiro obtenha os valores atuais:

**C:\\WINDOWS\\system32>**tsm configuration get -k searchserver.javamemopts
-Xmx512m -Xms512m -XX:+ExitOnOutOfMemoryError -XX:-UsePerfData

Em seguida, altere o valor da opção `-Xmx`. Inclua, mas não altere todas as outras opções:

tsm configuration set -k searchserver.javamemopts -v "**\-Xmx8g** -Xms512m -XX:+ExitOnOutOfMemoryError -XX:-UsePerfData"

Para obter mais detalhes sobre a chave de configuração `searchserver.javamemopts`, consulte [searchserver.javamemopts](https://help.tableau.com/current/server-linux/pt-br/cli_configuration-set_tsm.htm#searchserver_javamemopts).

### Tempos limite da sessão do cliente

É possível configurar quanto tempo os clientes de Pesquisa e navegação aguardarão para estabelecer uma conexão com o servidor de Pesquisa e navegação e com o Serviço de coordenação (Zookeeper). Ambos os valores de tempo limite são definidos como valores relativamente altos, mas se você tiver problemas de navegação no conteúdo do servidor e em registros do Vizportal e do processador em segundo plano mostrarem tempos limite ao conectar-se ao SOLR, tente aumentar essas configurações. Se isso não causar impacto, você pode estar com recursos limitados no computador do Tableau Server.

searchserver.connection\_timeout\_milliseconds

searchserver.zookeeper\_session\_timeout\_milliseconds

Para alterar os valores, use o comando `tsm configuration set`:

tsm configuration set -k searchserver.connection\_timeout\_milliseconds -v 

Para obter mais detalhes sobre a chave de configuração `searchserver.connection_timeout_milliseconds`, consulte [searchserver.connection\_timeout\_milliseconds](https://help.tableau.com/current/server-linux/pt-br/cli_configuration-set_tsm.htm#searchserver_cx_timeout_ms).

### Tempo limite da verificação de integridade da conexão do Zookeeper na inicialização

Quando o Tableau Server está sendo ligado, muitos recursos são consumidos, especialmente relacionado à utilização da CPU. Se a Pesquisa e navegação não fizer uma conexão com o Serviço de coordenação (Zookeeper), ocorrerá uma falha na inicialização. Para funcionar nesse contexto, o Tableau Server realiza uma verificação de integridade no Serviço de coordenação, antes de iniciar a Pesquisa e navegação.

Se o computador do Tableau Server estiver especialmente ocupado ou se a Pesquisa e navegação não for iniciada, aumente esse valor de tempo limite.

Um erro é gravado nos arquivos control-searchserver.log quando ocorre uma falha nessa verificação de integridade: `Failed zookeeper health check. Refusing to start SOLR.`

Para aumentar o tempo que o Tableau Server aguarda por uma verificação de integridade bem-sucedida, defina o valor de `searchserver.startup.zookeeper_healthcheck_timeout_ms` usando o comando `tsm configuration set`.

tsm configuration set -k searchserver.startup.zookeeper\_healthcheck\_timeout\_ms -v <nnnnnn>

Para obter mais detalhes sobre a chave de configuração `searchserver.startup.zookeeper_healthcheck_timeout_ms`, consulte [searchserver.startup.zookeeper\_healthcheck\_timeout\_ms](https://help.tableau.com/current/server-linux/pt-br/cli_configuration-set_tsm.htm#searchserver_zk_healthchk).