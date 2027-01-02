---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 48810aa90aa84bf36dabaceddde6f44d138fe1ad56d08a1ab633f04f16907751
title: Otimizar o desempenho de atualização do Bridge
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/to_bridge_eds_performance.md
canonical_url: https://help.tableau.com/current/online/pt-br/to_bridge_eds_performance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ec64b9891ad4c15cb3b8208623422f81d6adabb11e265717823d73701af09325
description: Optimize Tableau Bridge refresh performance for embedded data sources.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Otimizar o desempenho de atualização do Bridge

O Tableau Bridge oferece suporte a atualizações de extração de fontes de dados publicadas e fontes de dados inseridas. Publicar fontes de dados e pastas de trabalho permitem que você aumente o público de análise de dados na organização. As fontes de dados inseridas são salvas em uma pasta de trabalho e podem ser compartilhadas facilmente sem a necessidade de compartilhar a fonte de dados separadamente.

As fontes de dados publicadas e as fontes de dados inseridas têm vantagens. Em geral, uma atualização de fonte de dados publicada por meio do Bridge é melhor para tarefas de atualização de longa duração. Uma atualização de fonte de dados inserida por meio de Bridge é melhor para tarefas de atualização de curta duração e para fontes de dados integradas.

A tabela abaixo mostra algumas recomendações para escolher entre fontes de dados publicadas e fontes de dados inseridas com base no desempenho ao usar o Bridge.

**Observação**: o desempenho pode variar dependendo do hardware e da infraestrutura em que você está executando.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 280px;"><col style="width: 300px;"></colgroup><tbody><tr><td><b>Usar uma fonte de dados publicada </b></td><td><b>Usar uma fonte de dados inserida</b></td></tr><tr><td>A publicação de fontes de dados é um passo rumo à centralização do gerenciamento de dados. Você pode compartilhar a fonte de dados com diversas pastas de trabalho e criar políticas voltadas para minimizar a proliferação de fontes de dados e ajudar as pessoas a encontrar os dados certos para o trabalho que realizam. Para obter mais informações sobre fontes de dados publicadas, consulte <a href="https://help.tableau.com/current/pro/desktop/pt-br/publish_datasources_about.htm">Práticas recomendadas para fontes de dados publicadas</a>.</td><td>Você não deseja compartilhar as fontes de dados. Os dados estão disponíveis somente dentro da pasta de trabalho; ele não está disponível para outros usuários se conectarem.</td></tr><tr><td>Ao conectar-se a uma fonte de dados integrada que inclua apenas conexões de rede privada ou onde existam apenas conexões públicas leves juntamente com conexões de rede privada.</td><td>A fonte de dados inserida inclui grandes conjuntos de dados de uma fonte de dados de rede pública e tarefas de curta duração de conexões de rede privada.</td></tr><tr><td>Para tarefas de atualização de longa duração e dependendo da implantação do Bridge, uma fonte de dados publicada pode oferecer melhor desempenho.</td><td><p>Para tarefas de atualização de curta duração. O uso de fontes de dados inseridas pode não fornecer o desempenho ideal se o tempo de atualização da sua fonte de dados for superior a 10 minutos em uma fonte de dados publicada existente ou em uma pasta de trabalho com conexões diretas aos dados.</p><p>Para garantir que tarefas de atualização de longa duração não ocupem todos os recursos do sistema e não impeçam atualizações de outras extrações no seu site, o Tableau Cloud impõe um limite de tempo limite de 120 minutos para tarefas de atualização. Consulte <a href="https://help.tableau.com/current/online/pt-br/schedule_add.htm">Limite de tempo para atualizações de extrações</a>.</p></td></tr></tbody></table>

## Solução de problemas de atualização de extração de fonte de dados inserida

Se uma tarefa de atualização atingir o limite de tempo limite, você poderá tentar resolver o problema usando as opções a seguir.

- Reduza o tamanho das extrações. Para obter mais informações, consulte [Otimizar para extrações](https://help.tableau.com/current/server/pt-br/perf_optimize_extracts.htm).
- Se você estiver usando uma atualização completa, usar uma atualização incremental pode ajudar em alguns casos. Para obter mais informações, consulte [Permanecer dentro do tempo limite](https://help.tableau.com/current/online/pt-br/schedule_add.htm).
- Converta a fonte de dados inserida em uma fonte de dados publicada.