---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ae2237560cab2242e58e95b1d58c570d5be4096111c0360c3aa8a8cb3d49ee2e
title: Registrar e analisar o desempenho da pasta de trabalho
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/perf_record_create_desktop.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/perf_record_create_desktop.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f99ed70fad3f7ae698b4f7e9076c6e67f70ae330f89b403488b88d1c125a1713
description: Record and analyze workbook performance in Tableau Desktop.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Registrar e analisar o desempenho da pasta de trabalho

Sua pasta de trabalho está pronta e você está se perguntando se seu desempenho está demorando um pouco mais do que deveria.Para saber o que está deixando-a mais lenta, é possível usar um registro de desempenho para avaliar a sua pasta de trabalho.Isso é uma ideia especialmente boa, se você pretende compartilhar ou publicar a pasta de trabalho.

O recurso Registro de desempenho no Tableau, registra informações de desempenho sobre eventos importantes à medida que você interage com uma pasta de trabalho. Você pode visualizar as métricas de desempenho em uma pasta de trabalho criada pelo Tableau para analisar e solucionar diferentes eventos que são conhecidos por afetar o desempenho:

- Execução de consultas
- Compilação de consulta
- Codificação geográfica
- Conexões com fonte de dados
- Cálculos de layout
- Geração de extrações
- Combinação de dados
- Renderização do servidor (somente o Tableau Server)

O suporte do Tableau poderá solicitar que você crie uma pasta de trabalho de desempenho durante o diagnóstico de problemas de desempenho.

## Criar um registro de desempenho no Tableau Desktop

Para iniciar o registro de desempenho, siga esta etapa:

Ajuda >Configurações e desempenho >Iniciar registro de desempenho

Para parar o registro e exibir uma pasta de trabalho temporária contendo os resultados da sessão de registro, siga esta etapa:

Ajuda >Configurações e desempenho >Parar registro de desempenho

Agora você pode exibir a pasta de trabalho de desempenho e começar a sua análise.

Clique em Arquivo \> Salvar para salvar a pasta de trabalho no local escolhido.Se estiver enviando o registro para o suporte do Tableau, salve essa pasta de trabalho como um arquivo de pasta de trabalho em pacote (.twbx) e, em seguida, envie-o.

## Interpretar uma pasta de trabalho de registro de desempenho

Uma pasta de trabalho de registro de desempenho contém dois painéis principais: Resumo de desempenho e Exibições detalhadas. O painel resumo de desempenho fornece uma visão geral de alto nível dos eventos mais demorados. O painel Exibições detalhadas fornece muito mais detalhes e é destinado a ser usado por usuários avançados na criação de pasta de trabalho. O painel **Exibições detalhadas** só é visível quando a pasta de trabalho de registro de desempenho é aberta usando o Tableau Desktop.

## Resumo de desempenho

O painel **Resumo de desempenho** contém três exibições: **Linha do tempo**, **Eventos** e **Consulta**.

### Linha do tempo

A exibição na parte superior de um painel de registro de resumo de desempenho mostra os eventos que ocorreram durante o registro, organizados cronologicamente da esquerda para a direita. O eixo inferior mostra o tempo decorrido desde que o Tableau foi iniciado, em segundos.

Na exibição Linha do tempo, as colunas **Pasta de trabalho**, **Painel** e **Planilha** identificam o contexto dos eventos. A coluna **Evento** identifica a natureza do evento, e a coluna final mostra a duração de cada evento e como ele se compara cronologicamente a outros eventos registrados:

![Cronograma de desempenho da pasta de trabalho, mostrando eventos durante a gravação do cronograma.](/tableau/current/pt-br/pro/desktop/pt-br/Img/PerformanceTimeline.png)

### Eventos

A exibição intermediária em um painel de resumo de desempenho mostra os eventos, classificados por duração (da maior para a menor). Eventos com durações mais longas podem ajudar a identificar onde procurar primeiro, caso você queira acelerar sua pasta de trabalho.

![Um gráfico de barras horizontais exibindo a duração de vários eventos, organizados por tempo, com o evento mais longo posicionado no topo.](/tableau/current/pt-br/pro/desktop/pt-br/Img/PerformanceEvents.png)

Cores diferentes indicam tipos de eventos diferentes. A variedade de eventos que podem ser registrados é:

- Cálculo de layouts
    
    Se os layouts estiverem muito demorados, considere simplificar sua pasta de trabalho.
- Conexão com uma fonte de dados
    
    As conexões lentas podem ser devido a problemas de rede ou do servidor de banco de dados.
- Compilação de consulta
    
    Este evento capta a quantidade de tempo gasto pela Tableau na geração das consultas. Longos tempos de consulta de compilação indicam que as consultas geradas são complexas. A complexidade pode ser devido a muitos filtros, cálculos complexos ou geralmente a uma complicada agenda de trabalho. Exemplos de cálculos complexos incluem, cálculos longos, cálculos LOD ou cálculos aninhados. Tente simplificar a pasta de trabalho, usando filtros de ação ou movendo cálculos para o banco de dados subjacente.
- Execução de consulta
    
    - Para conexões dinâmicas, se as consultas estiverem demorando muito, pode ser que a estrutura de dados subjacente não esteja otimizada para o Tableau. Consulte a documentação do servidor de banco de dados. Como alternativa, considere usar uma extração para acelerar o desempenho.
    - Para extrações, se as consultas estiverem demorando muito, reveja seu uso de filtros. Se você tiver muitos filtros, será que um filtro de contexto faria mais sentido? Se você tiver um painel que usa filtros, considere usar filtros de ação, o que pode ajudar com o desempenho.
- Geração da extração
    
    Para acelerar a geração de extração, considere importar apenas alguns dados da fonte de dados original. Por exemplo, você pode filtrar por campos de dados específicos, ou criar uma amostra baseada em um número específico de linhas ou uma porcentagem dos dados.
- Codificação geográfica
    
    Para acelerar o desempenho da codificação geográfica, experimente usar menos dados ou filtrar os dados.
- Combinação de dados
    
    Para acelerar a combinação de dados, experimente usar menos dados ou filtrar os dados.
- Renderização do servidor
    
    Você pode acelerar a renderização do servidor executando processos adicionais do VizQL Server em outros computadores.

### Consulta

**Observação**: a partir do Tableau Desktop versão 2024.2.x, as gravações de desempenho de uma pasta de trabalho conectada a uma fonte de dados publicada no Tableau Cloud não incluem o evento `Executing query`. Isso é substituído por `executeQueries` e é por design.

Se você clicar em um evento **Executando consulta** na seção **Linha do tempo** ou **Eventos** de um painel de resumo de desempenho, o texto dessa consulta será exibido na seção Consulta.

Se estiver conectado a uma fonte de dados publicada, o texto de consulta é exibido em XML. Se estiver conectado diretamente à fonte de dados, a consulta é exibida em SQL, como mostrado abaixo:

![Consulta SQL para selecionar dados de estado.](/tableau/current/pt-br/pro/desktop/pt-br/Img/PerformanceQuery.png)

Caso faça sentido, é possível usar o texto da consulta para trabalhar com a equipe do seu banco de dados para otimizar no nível do banco de dados. Às vezes, a consulta será truncada e você precisará consultar o registro do Tableau para encontrar a consulta completa. A maioria dos servidores de banco de dados podem aconselhar você sobre como otimizar uma consulta adicionando índices ou outras técnicas. Consulte a documentação do servidor de banco de dados para obter detalhes.

Às vezes para obter eficiência, a Tableau combina múltiplas consultas em uma única consulta em relação aos dados. Neste caso, você pode ver um evento de Consulta executora para a planilha Null e zero consultas sendo executadas para suas planilhas nomeadas.

## Linha do tempo detalhada

Esta exibição é a versão detalhada da exibição de **linha do tempo** que mostra todos os eventos e separa itens individuais que foram agrupados na exibição **Linha do tempo**. Destina-se a ser usado por usuários avançados durante os projetos de pasta de trabalho.

## Exibições detalhadas

O painel **Exibições detalhadas** contém exibições de **Profundidade**, **CPU exclusiva**, **CPU inclusiva** e **Tempo decorrido**.

### Profundidade

A exibição **Profundidade** está localizada mais superiormente no painel **Exibições detalhadas** e fornece informações sobre o que acontece quando a solicitação é feita. Essa exibição é a mais útil quando filtrada para uma única solicitação do usuário. Exemplos de solicitações do usuário são: carregar uma exibição, selecionar uma marca ou alterar um filtro.

![Um gráfico exibindo atividades por profundidade e hora de início.](/tableau/current/pt-br/pro/desktop/pt-br/Img/performance-depth.png)

Cada barra na exibição de profundidade representa uma única atividade. Uma atividade é uma unidade de trabalho que é feita como parte do processamento de uma solicitação do usuário. Uma única solicitação de usuário resulta em múltiplas atividades. O comprimento de cada barra na exibição de profundidade é proporcional ao tempo decorrido para a atividade que a barra representa.

Atividades de alto nível aparecem no topo da exibição. Atividades mais abaixo são atividades secundárias geradas por atividades de alto nível.

Pairar sobre cada barra fornece detalhes adicionais sobre a atividade e também destaca a linha correspondente na **CPU** e na exibição de **Tempo decorrido** descrita na próxima seção.

A fim de reduzir as partes do pedido que levaram mais tempo, investigue atividades de longa duração nos níveis mais altos.

### CPU e Tempo decorrido

As exibições de **CPU** e **Tempo decorrido** aparecem na parte mais inferior do painel **Exibições detalhadas**. Você pode alternar entre as exibições de **CPU exclusiva**, **CPU inclusiva** e **Tempo decorrido** clicando nos botões de rádio.

![Um menu com três opções: CPU exclusiva, CPU inclusiva e Tempo decorrido. Cada opção é acompanhada de uma descrição de seu uso.](/tableau/current/pt-br/pro/desktop/pt-br/Img/performance-cpu-elaspsedTime.png)

Embora a exibição **Profundidade** possa ajudar na identificação visual rápida de atividades de longa duração, ela pode não necessariamente destacar atividades que acontecem várias vezes, com cada instância demorando um pouco. As exibições **CPU exclusiva**, **CPU inclusiva** e **Tempo decorrido** fornecem estatísticas agregadas para cad atividade. O número de vezes que uma atividade ocorreu é mostrado na coluna **Contagem** e o tempo total gasto por uma única atividade é mostrado usando o gráfico de barras.