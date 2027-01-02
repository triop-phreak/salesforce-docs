---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aa5cd6a1f1f8e69774a2fd3fcfba2f5babbc8a24a0d1c1e29ef27225279349b0
title: Tableau Prep Conductor
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server_process_prep_conductor.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server_process_prep_conductor.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 61558d6be1bf6f400e0dc67ab36e9cbaded98b2aeb67ce87c2a9dcb8ea3abb19
description: Understand the Tableau Prep Conductor process that runs flows.
---
[Pular para o conteúdo principal](#main-content)

# Tableau Prep Conductor

O processo Tableau Prep Conductor executa fluxos e processos de fluxos para ingestão pelo Catálogo de Dados. Ele usa a funcionalidade de agendamento e monitoramento do Tableau Server para que você possa automatizar os fluxos em execução para atualizar a saída de fluxo. A partir de 2020.4, o Data Management só é necessário para agendar fluxos para execução no Tableau Server. Para obter mais informações, consulte [Tableau Prep Conductor](https://help.tableau.com/current/server-linux/pt-br/prep_publishserver_overview.htm).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tableau Prep Conductor</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O status do processo de Tableau Prep Conductor é visível na página Status. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/service_viewstatus.htm" class="xref">Exibir o status de processos do servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registros</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Os logs gerados pelo processo do Tableau Prep Conductor são encontrados em <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>flowprocessor</code>. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/logs_loc.htm" class="xref">Locais de arquivo de registro e registros do Tableau Server</a>.</td></tr></tbody></table>

O Tableau Prep Conductor usa os seguintes componentes para executar fluxos:

- **Processador em segundo plano:** o Tableau Prep Conductor usa o processo do Processador em segundo plano para executar fluxos. O Processador em segundo plano é um processamento único, por isso cada instância do processo em um nó pode executar um fluxo por vez. Ao adicionar mais Processadores em segundo plano a um nó, você pode aumentar o número de fluxos que podem ser executados em paralelo nesse nó. Os processos do Processador em segundo plano podem ter até metade do número de núcleos físicos desse nó.
- **Conectores:** o Prep Conductor usa os conectores de dados do Tableau compatíveis para se conectar aos dados. Para obter uma lista dos conectores compatíveis, consulte [Conectores compatíveis](https://www.tableau.com/pt-br/products/techspecs).
- **Processador de dados:** qualquer alteração nas etapas de dados ou transformação no seu fluxo que não pode ser enviada para a fonte de dados subjacente é processada usando o Processador de dados. Por exemplo, o SQL Server não oferece suporte nativo a expressões regulares. Ao se conectar ao SQL Server, o Tableau Prep permite gravar cálculos de expressões regulares. O Tableau Prep Conductor usa o Processador de dados para carregar temporariamente os dados e executar a expressão regular.

## Recomendações de desempenho e escala

- **Isolar fluxos para um nó separado:** a execução do Tableau Prep Conductor em um nó separado vai isolar os fluxos de trabalho do fluxo de outras cargas de trabalho do Tableau. Isso é altamente recomendável, pois os fluxos do Prep usam muito a CPU e a RAM.
- **Gerenciar as agendas de fluxo:** você pode controlar a execução de fluxos criando agendas de fluxo. Essas agendas permitem determinar quando os fluxos serão executados e com que frequência, a prioridade dessa agenda e se os itens nessa agenda serão executados em série ou em paralelo.
- **Adicionar recursos:** ao dimensionar o ambiente do Tableau Prep Conductor, é recomendável escalonar até oito núcleos físicos por nó em execução e até quatro processadores em segundo plano em cada um deles. À medida que você precisar de mais recursos, é recomendável adicionar mais nós ao ambiente de servidor.

Você pode monitorar a atividade do usuário e o desempenho dos fluxos usando exibições administrativas. Para obter mais informações, consulte [Monitorar integridade e desempenho do fluxo](https://help.tableau.com/current/server-linux/pt-br/prep_conductor_monitor_flow.htm).

## Topologia e configuração

Por padrão, o Tableau Prep Conductor ele é habilitado automaticamente em um nó que tenha o processador em segundo plano habilitado. Se a função de nó estiver definida para excluir fluxos, o Tableau Prep Conductor não será instalado nesse nó. Para obter mais informações, consulte [Gerenciamento de carga de trabalho por meio das funções de nó](https://help.tableau.com/current/server-linux/pt-br/server_node_roles.htm).

É recomendável habilitar o Tableau Prep Conductor em um nó dedicado para executar fluxos. Para obter mais informações, consulte os tópicos a seguir:

- Para novas instalações do Tableau Server, consulte [Etapa 1 (nova instalação): instalar o Tableau Server com o Tableau Prep Conductor](https://help.tableau.com/current/server-linux/pt-br/prep_conductor_new_install.htm)
- Para habilitar o Tableau Prep Conductor em uma instalação existente do Tableau Server, consulte o tópico [Etapa 1 (instalação existente): habilitar o Tableau Prep Conductor](https://help.tableau.com/current/server-linux/pt-br/prep_conductor_add_to_existing_install.htm).