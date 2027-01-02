---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8d27f7dcd38bcef8bf8a4de33737cdf822db607ccae3d0c15e4ab51892b330f6
title: Gerenciamento de carga de trabalho por meio das funções de nó
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server_node_roles.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server_node_roles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fc83d20284c34effe8776cb62fc0435e12733b9002ac07badcafd3dc5dcf8c79
description: Manage workloads using Backgrounder and File Store node roles.
products:
  - Tableau Advanced Management
  - Tableau Data Management
---
[Pular para o conteúdo principal](#main-content)

# Gerenciamento de carga de trabalho por meio das funções de nó

Usando as funções de nó, é possível configurar onde certos tipos de cargas de trabalho são processados na instalação do Tableau Server. Os recursos das funções de nó permitem dedicar e dimensionar recursos para cargas de trabalho específicas. Você pode configurar funções de nó para o Processador em segundo plano e Armazenamento de Arquivo.

A função de nó do Processador em segundo plano especifica o tipo de tarefas em segundo plano que devem ser executadas em um nó, enquanto a função de nó Armazenamento de arquivo especifica o tipo de carga de trabalho de extração que deve ser executada em um nó. Ambas as funções de nó são especificadas em um nível de nó. Embora essas funções de nó possam trabalhar de forma independente para otimizar a carga de trabalho selecionada, as duas funções de nó em combinação podem ser usadas para especializar nós de servidor e executar preferencialmente cargas de trabalho selecionadas para otimizar o desempenho e extrair cargas de trabalho pesadas. Essa combinação é discutida com mais detalhes posteriormente na seção [Funções de nó de armazenamento de arquivos](#file-store-node-roles)

## Funções de nó do processador em segundo plano

O processo do Processador em segundo plano executa as tarefas do Tableau Server, incluindo atualizações de extração, assinaturas, tarefas de fluxo, tarefas “Executar agora” e tarefas iniciadas por _tabcmd_. A execução de todas essas tarefas pode usar muitos recursos da máquina. Se você tiver mais de um nó do Processador em segundo plano no cluster, é possível gerenciar a carga de trabalho do Processador em segundo plano especificando o tipo de tarefas que um Processador em segundo plano pode executar em um nó, usando o recurso da função de nó do Processador em segundo plano.

Essa opção de configuração está disponível no momento somente por meio dos comandos CLI do TSM e é útil apenas em clusters de vários nós. Se você tiver apenas um nó, o Processador em segundo plano será definido para executar todas as tarefas por padrão e isso não pode ser alterado.

### Uso das funções de nó do Processador em segundo plano

O recurso da função de nó do Processador em segundo plano destina-se a proporcionar mais controle e governança sobre o local em que certos tipos de cargas de trabalho do Processador em segundo plano são processados na instalação do Tableau Server e permite dedicar e dimensionar recursos para cargas de trabalho específicas.

Por exemplo, se a implantação tiver muitas extrações e os usuários estiverem executando muitas atualizações de extração ou trabalhos de criptografia, talvez seja interessante dedicar um nó para atualizações de extração. Da mesma forma, no caso de assinaturas, se a instalação do Tableau Server processar muitas assinaturas e você quiser garantir que outros trabalhos não consumam os recursos de assinaturas, é possível dedicar um nó para assinaturas. Nesses casos, também seria interessante dedicar outros nós do processador em segundo plano às cargas de trabalho que não se referem a atualizações de extração ou assinaturas.

Para oferecer suporte à alta disponibilidade, o Tableau recomenda ter vários nós dedicados a uma carga de trabalho específica. Por exemplo, se você dedicar um nó para atualizações de extração, deverá também configurar um segundo nó para processar a carga de trabalho da atualização de extração. Dessa forma, se um nó dedicado a atualizações de extração estiver indisponível, as atualizações de extração ainda poderão ser processadas pelo outro nó.

### Opções de configuração

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td><b>Configuração</b></td><td><b>Trabalhos</b></td></tr><tr><td>todos os trabalhos (padrão)</td><td>Todos os trabalhos do Tableau Server</td></tr><tr><td>fluxos</td><td>Trabalhos de execução de fluxo.</td></tr><tr><td>nenhum fluxo</td><td>Todos os trabalhos, exceto fluxos.</td></tr><tr><td>atualizações de extração</td><td><p>Trabalhos criados para:</p><p>Atualizações incrementais, atualizações completas, criptografia e descriptografia de todas as extrações, incluindo as extrações criadas pelas saídas de fluxo.</p></td></tr><tr><td>assinaturas</td><td>Trabalhos de assinatura</td></tr><tr><td>system</td><td>Trabalhos de manutenção do sistema que interagem com outros processos do <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>. Por exemplo, limpeza de trabalhos travados, coleta de eventos de banco de dados e sincronização do Active Directory.</td></tr><tr><td>atualizações de extração e assinaturas</td><td>Atualizações de extração, criptografia e descriptografia de todas as extrações, incluindo as extrações criadas pelas saídas de fluxo e trabalhos de assinatura.</td></tr><tr><td>nenhuma atualização de extração</td><td>Todos os trabalhos, exceto as atualizações de extração, criptografia e descriptografia de extração de todas as extrações, incluindo as extrações criadas pelas saídas de fluxo.</td></tr><tr><td>nenhuma assinatura</td><td>Todos os trabalhos, exceto assinaturas.</td></tr><tr><td>nenhuma atualização de extração e assinatura</td><td>Todos os trabalhos, exceto as atualizações de extração, criptografia e descriptografia de todas as extrações, incluindo as extrações criadas pelas saídas de fluxo e assinaturas.</td></tr><tr><td>no-system</td><td>Todos os trabalhos, exceto trabalhos de manutenção do sistema.</td></tr></tbody></table>

Para obter mais informações sobre como usar os comandos tsm para definir a função de nó, consulte [tsm topology](https://help.tableau.com/current/server-linux/pt-br/cli_topology_tsm.htm).

**Observação:** fazer configurações para funções de nó requer uma reinicialização do servidor e exigirá algum tempo de inatividade. Para obter mais informações, consulte [tsm pending-changes](https://help.tableau.com/current/server-linux/pt-br/cli_pending-changes.htm).

#### Requisitos da licença

Ao configurar um nó para realizar apenas um tipo específico de tarefas, como fluxos, atualizações de extração e assinaturas, você deve ter uma das seguintes licenças ativadas no Tableau Server:

- Para configurar um nó para executar fluxos, você deve ter uma licença válida do Data Management ativada no servidor e o Tableau Prep Conductor em execução nesse nó. Para saber mais sobre o Tableau Prep Conductor, consulte [Tableau Prep Conductor](https://help.tableau.com/current/server-linux/pt-br/prep_publishserver_overview.htm).
- Para configurar um nó para executar atualizações de extração, assinaturas e qualquer combinação relacionada a atualizações de extração e assinaturas, você deve ter os recursos do Advanced Management habilitados no Tableau Server. Se a licença expirar ou for desativada, você verá um erro sempre que fizer uma alteração na configuração do Servidor. Para obter mais informações sobre o Advanced Management, consulte [Sobre o Tableau Advanced Management no Tableau Server](https://help.tableau.com/current/server-linux/pt-br/itm_intro.htm).

> [!IMPORTANT]
> 
> Importante!  
> Embora os fluxos, atualizações de extração e assinaturas possam ser caros e consumir muitos recursos, eles não são os únicos trabalhos que podem exigir recursos dedicados. No **grupo de todos os trabalhos**, existe uma variedade de trabalhos do Sistema que o Processador em segundo plano executa, como a geração de miniatura para pastas de trabalho. Verifique se os nós que executam trabalhos que não se referem a atualizações de extração, assinaturas ou fluxos têm recursos de máquina suficientes.

Para obter mais informações sobre como configurar as funções de nó usando os comandos do TSM, consulte [tsm topology set-node-role](https://help.tableau.com/current/server-linux/pt-br/cli_topology_tsm.htm#TSMSetNodeRole).

#### Considerações

Há algumas regras que você deve considerar ao configurar as funções de nó do Processador em segundo plano indicadas abaixo:

- Somente uma configuração da função de nó pode ser definida para um nó de cada vez. Não é possível configurar várias funções de nó em um nó.
- Para configurar uma função de nó, deve haver pelo menos um processo do Processador em segundo plano nesse nó.
- Se você tiver apenas um nó do Processador em segundo plano, configure esse nó para executar todos os trabalhos. Essa é a configuração padrão e não requer licenciamento adicional.
- Se você tiver mais de um nó do Processador em segundo plano, ele deve ser configurado para gerenciar todos os trabalhos. Isso pode ser feito das seguintes maneiras:
    
    - Configure um dos nós para executar todos os trabalhos usando a opção Todos os trabalhos. Essa é a maneira mais fácil e direta.
    - Usando uma das configurações de exceção em um dos nós:
        
        - nenhum fluxo
        - nenhuma assinatura
        - nenhuma atualização de extração
        - nenhuma atualização de extração e assinatura

Por exemplo, em um cluster onde existem três processadores em segundo plano, você pode ter um nó configurado para executar fluxos, um para executar assinaturas e atualizações de extração e um para executar todos os trabalhos, exceto fluxos, assinatura e atualizações de extração.

**Observação:** a capacidade de especificar funções de nó para executar fluxos ou executar todos os trabalhos, exceto fluxos ou executar todos os trabalhos foi introduzida na versão 2019.1.

## Funções de nó de armazenamento de arquivos

O [Armazenamento de arquivo do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/server_process_filestore.htm) controla o armazenamento das extrações. Há três categorias amplas de cargas de trabalho que dependentes da extração.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td><b>Extrair carga de trabalho</b></td><td><b>Serviço de execução</b></td></tr><tr><td>Atualizar</td><td>Processador em segundo plano</td></tr><tr><td>Consulta</td><td>Processador de Dados</td></tr><tr><td>Back-up/Restaurar</td><td>Back-up/Restaurar</td></tr></tbody></table>

O gerenciamento de funções de nó do armazenamento de arquivos combinado ao Processador em segundo plano oferece aos administradores de servidor a capacidade de especializar nós de servidor para dar preferência à execução de cargas de trabalho selecionadas para otimizar o desempenho de todas as categorias de cargas de trabalho com uso intendo de extrações.

É possível especializar um nó para executar cargas de trabalho de consulta de extração por meio de uma topologia que tem apenas nós independentes do Processador de dados. Para obter mais informações, consulte [Otimizar para ambientes - com muitas consultas de extração](https://help.tableau.com/current/server-linux/pt-br/perf_tuning_long_queries_for_extracts.htm). No entanto, isso está às custas da cargas de trabalho de atualização de extração, que são executadas pelos nós do Processador em segundo plano. Com a abordagem de isolamento com base na topologia, as cargas de trabalho de atualização intensas do Processador em segundo plano podem ficar mais lentas, pois nenhum nó do Processador em segundo plano possui um Armazenamento de arquivo, o que direciona todo o tráfego de atualização de extrações para a rede.

Com a opção de configuração da função de nó de armazenamento de arquivos, é possível designar certos nós de servidor que processam consultas de extração a serem selecionadas na lista de nós de servidor que podem fazer isso. Isso ajuda a acelerar as cargas de trabalho, como atualizações de backup e extração, permitindo que os administradores de servidor habilitem o Armazenamento de arquivos em nós de servidor do Processador em segundo plano, o que impede que as consultas de extração sejam executadas nesses nós. Esse recurso é útil se você tiver uma carga de trabalho de consulta e de atualização com uso intenso de extrações e quiser atingir o desempenho ideal da consulta de extração e desempenho de atualização.

### Diretrizes para otimizar a atualização de extração e backup ou restauração das cargas de trabalho.

Comece a partir de uma topologia com nós especializados do Mecanismo de dados (consulte [Otimizar para ambientes - com muitas consultas de extração](https://help.tableau.com/current/server-linux/pt-br/perf_tuning_long_queries_for_extracts.htm)).

**Observação:** no diagrama e procedimento abaixo, o nó 1 é o Nó Inicial, o nó 2 é o Nó Adicional 1, o nó 3 é o Nó Adicional 2 e o nó 4 é o Nó Adicional 3.

![Topologia 1 - Nós de mecanismo de dados dedicados](/tableau/current/pt-br/server-linux/pt-br/Img/perf_config_query_extract.png)Topologia 1 - Nós de mecanismo de dados dedicados

1. Adicionar armazenamento de arquivo ao nó 1.  
    `tsm topology set-process -n node1 -pr filestore -c 1`
2. Designar Nó 3 e Nó 4 para preferencialmente executar cargas de trabalho de consultas de extrações  
    `tsm topology set-node-role -n node3, node4 -r extract-queries`
3. Designar o Nó 1 para executar preferencialmente as cargas de trabalho com uso intenso de extrações.  
    `tsm topology set-node-role -n node1 -r extract-refreshes`
4. Designar o Nó 2 para executar preferencialmente as cargas de trabalho sem uso intenso de extrações.  
    `tsm topology set-node-role -n node2 -r no-extract-refreshes`
5. Aplique as alterações pendentes.  
    `tsm pending-changes apply`

![Topologia 2](/tableau/current/pt-br/server-linux/pt-br/Img/perf_config_query_extract_2.png)Topologia 2 - Nó de armazenamento extra de arquivos

**Observação:** na implantação do Tableau Server, adicionar funções de armazenamento de arquivos aos nós existentes aumentará temporariamente o I/O de rede entre todos os nós do Armazenamento de arquivos enquanto o novo Armazenamento de arquivos estiver sendo sincronizado. A duração dessa operação depende do volume de dados no Armazenamento de arquivos e da capacidade de largura de banda da rede. O status da sincronização pode ser monitorado usando a GUI na Web do TSM. Se você estiver adicionando mais de um Armazenamento de arquivos à implantação, é recomendável adicioná-los consecutivamente e aguardar a conclusão da sincronização inicial entre cada adição do Armazenamento de arquivos.

#### Gerenciamento de carga de trabalho de consulta de extração de ajuste

Quando as consultas de extração de assinaturas de e-mail e alertas métricos estão sendo executadas ao mesmo tempo em que os usuários estão visualizando de forma interativa as exibições baseadas em extrações, os usuários podem ter tempos de carga mais lentos do que a visualização normal. Use as seguintes funções de nó para ajustar como essas cargas de trabalho são priorizadas.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td><b>Função de nó para usar</b></td><td><b>Tipo de carga de trabalho de consulta de extração</b></td><td><b>Exemplo</b></td></tr><tr><td><code>extract-queries</code></td><td>agendada</td><td>assinaturas de e-mail e alertas métricos</td></tr><tr><td><code>extract-queries-interactive</code></td><td>interactive</td><td>usuários visualizando uma exibição baseada em extração</td></tr></tbody></table>

Se a implantação do servidor estiver vendo crescimento em assinaturas de e-mail e alertas métricos, você poderá adicionar nós e atribuir a função de nó `extract-queries` que os torna mais disponíveis para lidar com assinaturas e alertas.

Se a implantação do servidor estiver observando o crescimento de usuários visualizando exibições baseadas em extrações, você pode adicionar nós e atribuir a função de nó `extract-queries-interactive`, que os torna priorizar consultas interativas de extração para reduzir os tempos de carga de visualização baseados em extrações. A função do nó `extract-queries-interactive` é uma preferência e não um isolamento rigoroso. Isso significa que as consultas serão encaminhadas para nós que tenham a função de nó `extract-queries-interactive` atribuída. Se você tiver vários nós com a função `extract-queries-interactive`, as consultas serão encaminhadas com base na integridade do nó.

Por exemplo, adicione um nó e atribua-o para executar preferencialmente as cargas de trabalho `extract-queries-interactive`.

- `tsm topology set-node-role -n node4 -r extract-queries-interactive`

### Opções de configuração

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td><b>Configuração</b></td><td><b>Trabalhos</b></td></tr><tr><td>todos os trabalhos (padrão)</td><td>Todos os trabalhos do Tableau Server</td></tr><tr><td>extract-queries</td><td>Tarefas criadas para consultas de extração. Os nós selecionados serão executados como all-jobs e priorizarão o processamento das consultas de extração.</td></tr><tr><td>extract-queries-interactive</td><td>Tarefas criadas para consultas de extração. Os nós selecionados serão executados como todos os trabalhos e priorizarão o processamento de consultas de extração interativas, como aquelas que são executadas quando um usuário está olhando para sua tela e aguardando o carregamento de um painel baseado em extração. Esta é uma configuração avançada e só deve ser usada se o cluster tiver uma carga de trabalho pesada de assinatura e alertas, que faz com que os usuários tenham um desempenho diminuído em tempos de carregamentos de visualização que são executados na mesma hora que carregamentos agendados.</td></tr></tbody></table>

Para obter mais informações sobre como configurar as funções de nó usando os comandos do TSM, consulte [tsm topology set-node-role](https://help.tableau.com/current/server-linux/pt-br/cli_topology_tsm.htm#TSMSetNodeRole).

#### Requisitos da licença

Para configurar um nó para executar consultas de extração, você deve ter uma licença válida do Advanced Management ativada no Tableau Server.

## Como ver as funções do nó

Use o comando a seguir para ver quais funções de nó estão configuradas atualmente no Tableau Server:  
`tsm topology list-nodes -v`

## Quem pode fazer isso

Os administradores do Tableau Server podem configurar funções de nó e ativar as chaves do produto necessárias.