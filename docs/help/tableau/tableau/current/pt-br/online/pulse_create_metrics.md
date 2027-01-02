---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ea7d085f9adde26397abbe3559f806e15c2ea13107dfe02d52b22a401ef01cab
title: Criar métricas com o Tableau Pulse
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/pulse_create_metrics.md
canonical_url: https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b0b6fcf4d145b2fc7c56363ca65b25c43ae04f5ac2576288b55f9744fc18cd1f
description: Create metric definitions and metrics in Tableau Pulse.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Criar métricas com o Tableau Pulse

O Tableau Pulse fornece informações sobre seus dados com base nas métricas que você define.Depois de criar uma métrica, você pode adicionar membros da sua organização como seguidores, e eles receberão um e-mail regular ou um resumo do Slack sobre seus dados.Este resumo revela tendências, discrepâncias e outras mudanças, mantendo os seguidores atualizados sobre os dados relevantes para seu trabalho.Para saber mais sobre os dados, esses usuários podem investigar uma métrica no Tableau Cloud e ver como diferentes fatores contribuem para alterações nos dados.Essas informações são necessárias para tomar decisões baseadas em dados sem exigir que façam análises complexas no Tableau.

![Página inicial do Pulse](/tableau/current/pt-br/online/pt-br/Img/pulse_home.png)

## Definições de métrica e métricas

Por trás de cada métrica no Tableau Pulse há uma definição de métrica.Os espectadores interagem com as métricas.As definições de métricas especificam os metadados principais dessas métricas.

![Relacionamento pai-filho entre definições e métricas](/tableau/current/pt-br/online/pt-br/Img/pulse_metric_definition_diagram.png)

**Definições de métrica** são o conjunto de metadados que funciona como fonte única de verdade para todas as métricas baseadas neles.Definido por um usuário com uma função de site Creator, Administrador de Site Explorer ou Explorer (pode publicar).A tabela a seguir fornece um exemplo dos metadados capturados por uma definição de métrica.

<table class="table--plain"><caption>Definição de métrica para Vendas em Superlojas</caption><tbody><tr><th>Campo de definição</th><th>Valor de exemplo</th></tr><tr><td>Nome</td><td>Vendas em Superlojas</td></tr><tr><td>Medição e agregação</td><td>Soma das vendas</td></tr><tr><td>Dimensão de tempo</td><td>Data do pedido</td></tr><tr><td>Comparado com</td><td>Ano passado</td></tr><tr><td>Filtros métricos ajustáveis</td><td>Região, categoria</td></tr><tr><td>Formato de Número</td><td>Moeda</td></tr><tr><td>Medida de meta da fonte de dados</td><td>Meta de vendas</td></tr><tr><td>Granularidade da medida de meta</td><td>Diariamente</td></tr><tr><td>O valor crescente é</td><td>Favorável</td></tr></tbody></table>

**Métricas** são os objetos interativos que ficam na frente de uma definição.Criada quando os usuários ajustam filtros ou opções de tempo, o que significa que pode haver muitas métricas baseadas em uma definição.Os usuários acompanham e exploram métricas para obter informações.As tabelas a seguir fornecem um exemplo das opções configuradas para métricas.Essas opções são aplicadas sobre o valor principal especificado pela definição da métrica.

<table class="table--plain"><caption>Métrica para Vendas em Superlojas – Tecnologia</caption><tbody><tr><th>Opção métrica</th><th>Valor de exemplo</th></tr><tr><td>Período</td><td>Trimestre acumulado</td></tr><tr><td>Filtros</td><td>Categoria: Tecnologia</td></tr><tr><td>Objetivo manual</td><td>80K</td></tr></tbody></table>

<table class="table--plain"><caption><p>&nbsp;</p><p>Métrica para Vendas em Superlojas – Material de escritório</p></caption><tbody><tr><th>Opção métrica</th><th>Valor de exemplo</th></tr><tr><td>Período</td><td>Acumulado do ano</td></tr><tr><td>Filtros</td><td>Categoria: Materiais de escritório</td></tr><tr><td>Objetivo manual</td><td>200K</td></tr></tbody></table>

Para começar a usar o Tableau Pulse, crie uma definição de métrica que capture o valor principal que você deseja rastrear.No seu nível mais básico, este valor é uma medida agregada rastreada com base numa dimensão de tempo.A definição também especifica opções como as dimensões pelas quais os visualizadores podem filtrar, o modo como o valor é formatado e os tipos de informações exibidos.

Quando você cria essa definição, o Tableau cria automaticamente uma métrica e direciona você para a página dessa métrica.A métrica inicial criada para uma definição não tem filtros aplicados, mas sempre que você ou outro membro da sua organização ajusta os filtros de métrica ou opções de tempo de uma nova maneira, o Tableau Pulse cria uma métrica adicional.

As pessoas na sua organização seguem métricas, não definições de métricas.Seguindo métricas individuais, eles obtêm informações específicos para as dimensões que são importantes para eles.A definição existe para permitir que você gerencie os dados das métricas de um único objeto pai.Se um campo na sua fonte de dados for alterado, você poderá atualizar a definição para refletir essa alteração, e todas as métricas com base nessa definição também refletirão a alteração.

Digamos que você seja membro de uma organização de vendas e que essa organização precise monitorar métricas em diferentes territórios e linhas de produtos.No Tableau Pulse, você criaria uma definição de métrica que incluísse o valor principal da soma das vendas diárias com filtros de métrica ajustáveis para região e linha de produtos.Em seguida, você criaria métricas para cada região e linha de produtos.Por fim, você adicionaria membros da sua organização como seguidores às métricas que abrangem onde e o que eles vendem.

## O que torna o Tableau Pulse diferente

O Tableau Pulse apresenta uma maneira simplificada para criar definições de métricas, de modo que, com apenas algumas seleções, você possa fazer uma definição que normalmente exigiria cálculos complexos para criar na criação tradicional de visualização do Tableau.Os membros da sua organização usam essa definição de métrica como ponto de partida para tornar as métricas relevantes para suas necessidades, dividindo os dados com base em diferentes dimensões ou opções de tempo.Como as informações sobre essas métricas são enviadas diretamente aos seguidores, seus colegas obtêm os dados necessários em seu fluxo de trabalho.

Com o Tableau Pulse, os usuários têm uma maneira fácil e de autoatendimento de participar da exploração guiada de dados.Eles podem fazer sugestões de perguntas para ver como diferentes dimensões afetam os dados.Essa exploração guiada complementa a análise mais livre possível com a experiência tradicional de criação de visualização do Tableau é permite que usuários não familiarizados com a análise do Tableau entendam seus dados.

![Perguntas e respostas sobre dados métricos](/tableau/current/pt-br/online/pt-br/Img/pulse_qa.png)

Observe que, embora algumas partes do Tableau Pulse sejam semelhantes a outros recursos do Tableau, o Tableau Pulse combina métricas e informações em uma experiência simplificada.Em fevereiro de 2024, com o lançamento do Tableau Pulse, o Pergunte aos dados e o recurso Métricas herdado do Tableau foram descontinuados.Assim como o Pergunte aos dados, o Tableau Pulse permite que você faça perguntas sobre seus dados, para que você possa saber como e por que estão por trás dos números que vê.O Tableau Pulse também permite criar e monitorar métricas, como o recurso Métricas herdado, mas as métricas do Tableau Pulse não são independentes.Essas métricas são a fonte de informações sobre os dados.

## Requisitos de fonte de dados para definições de métricas

Você cria uma definição de métrica conectando-se a uma fonte de dados publicada.Para obter informações sobre como estruturar essa fonte de dados, consulte [Configurar seu dados para o Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_data_source_requirements.htm).

## Configurar a definição principal

Depois de garantir que sua fonte de dados funcionará com o Tableau Pulse, você estará pronto para começar a criar sua definição.O editor de definições é otimizado para telas maiores, portanto você deve criar sua definição usando um computador desktop ou laptop em vez de um dispositivo móvel.

Para criar definições de métricas, você precisa de uma função de site Creator, Administrador de site Explorer ou Explorer (pode publicar) no Tableau Cloud.Se você tiver uma função de site de Viewer, poderá acompanhar métricas e descobrir informações, mas não poderá criar definições de métricas.

1. Na página inicial do Tableau Pulse, selecione Nova definição de métrica.
2. Selecione uma fonte de dados para se conectar e selecione Conectar.
3. Para o Nome, insira um nome que não esteja em uso por outras definições de métrica.
    
    Esse nome aparece em todas as métricas com base na definição, então escolha um nome que seja fácil de ser entendido por outras pessoas.
4. Para a Descrição (opcional), forneça breves detalhes para ajudar outras pessoas a entender os dados.
    
    A descrição aparece na página de definição.Na página de exploração de informações de cada métrica, a descrição aparece quando os usuários selecionam o ícone de informações.
5. Em Links (opcional), adicione até cinco links.Esses links aparecem na página Exploração de informações de uma métrica.Os links devem começar com `https://`.
6. Em Marcas, adicione até 10 marcas.É possível reutilizar marcas existentes para outro conteúdo do Tableau ou criar novas marcas.Essas marcas aparecem na definição da métrica e em todas as métricas com base na definição.Na página inicial do Tableau Pulse, os usuários podem classificar suas métricas seguidas e filtrar definições de métricas por marca.

### Definir o valor da métrica

1. Para Medida, selecione o campo a ser rastreado.
    
    Você pode selecionar uma medida ou dimensão, mas as dimensões devem ser agregadas como uma contagem ou contagem (distinta) para que resultem em uma medida que possa ser rastreada.
2. Para Agregação, selecione como o Tableau Pulse deve agregar o campo que você está rastreando.
    
    Se você precisar de uma agregação mais complexa, consulte [Criar uma definição avançada](#advanced).
3. Para a Temporalidade, selecione Ao longo do tempo ou Último ponto no tempo.
    
    A configuração de temporalidade controla se o valor da métrica e o valor dos pontos em um gráfico de métrica são cumulativos durante o período ou um valor de instantâneo para a data mais recente.Por exemplo, uma métrica com um período mensal e uma temporalidade de horas extras mostraria, no 15º dia do mês, um valor cumulativo para os dias 1 a 15.Essa mesma métrica com uma temporalidade pontual mostraria um valor que captura os dados como estão no dia 15.
    
    Essa configuração também afeta as opções disponíveis para a configuração Mostrar valores de minigráficos até hoje.Métricas com temporalidade pontual sempre têm um gráfico não cumulativo.Além do gráfico geral ser não cumulativo, para uma temporalidade pontual, cada ponto no gráfico métrico mostra o valor da última data no período coberto por esse ponto.Portanto, para um gráfico em que cada ponto representa uma semana de dados, o valor é a última data nessa semana.
4. Para Mostrar valores de minigráficos até o momento como, selecione se deseja que os pontos no gráfico de métrica sejam exibidos como um total acumulado ou como valores não cumulativos.
    
    Essa configuração se aplica ao minigráfico, ao gráfico de linhas de visão geral e às informações aplicáveis.Para métricas que são somas, o valor atual mostrado na parte superior da métrica será sempre um total acumulado para o período que você está monitorando.
5. Para Filtros de definição (opcional), selecione valores para limitar os dados métricos.
    
    Os filtros de definição afetam os dados de todas as métricas com base na definição e não são ajustáveis​pelo visualizador.Os campos adicionados como filtros de definição alteram o significado da definição.Por exemplo, um filtro de definição pode excluir pedidos devolvidos para definir vendas líquidas.Se você quiser simplesmente usar um campo para segmentar os dados, adicione um filtro de métrica ajustável, disponível na seção Opções.Para obter mais informações, consulte [Definir opções de métricas](#options).
6. Para a Dimensão de tempo, selecione o campo para definir a série temporal.Em março de 2025, as configurações avançadas de tempo foram movidas para a etapa Tempo.Para configurar essas opções, consulte [Configurar as definições de tempo](#time-settings).

#### Como os calendários fiscais funcionam com métricas

Se a sua dimensão de tempo estiver configurada para usar um calendário fiscal, o Tableau Pulse usará esse calendário.As métricas baseadas em uma definição com calendário fiscal mostram anos fiscais e trimestres fiscais em gráficos e informações.Quando você cria uma definição, o mês de início fiscal é listado no campo de dimensão de tempo, se houver algum definido.Não é possível ajustar o calendário fiscal no Tableau Pulse.Para alterá-lo, edite a fonte de dados usada pela definição.Para obter mais informações, consulte [Datas fiscais](https://help.tableau.com/current/pro/desktop/pt-br/dates_fiscal.htm).

#### Criar uma definição avançada

Se você preferir a flexibilidade de trabalhar no ambiente de criação de visualização tradicional do Tableau ou se precisar criar campos calculados, use o editor de análise avançada.O uso do editor de análise avançada é opcional.

1. No painel de definição, selecione Criar definição avançada.
2. Adicione campos às divisórias de medida, dimensão de tempo e filtros.
    
    Somente os campos, incluindo os campos calculados, que você adiciona a essas divisórias são salvos pelo editor.As alterações no formato dos números, os ajustes de granularidade ou os cálculos de tabela feitos no editor avançado não são transferidos.Em vez disso, use as configurações de definição para definir uma [granularidade de tempo mínima](#minimum-time) ou [alteração do formato do número](#number-format).
3. Selecione Aplicar.
    
    Os campos adicionados no editor substituem os campos equivalentes no painel de definição.Para editar esses campos, reabra o editor.Não é possível editar campos configurados no editor de análise avançada no painel de definição.

### Definir opções de métricas

1. Para Filtros métricos ajustáveis, adicione pelo menos uma opção.
    
    Essas opções de filtro aparecem em métricas e permitem que os usuários definam o escopo dos dados para atender às suas necessidades.O filtro cria métricas adicionais com base em uma definição.Os primeiros 20 campos que você adicionou como filtros de métricas ajustáveis também determinam as dimensões usadas para gerar informações sobre os dados.Se você adicionar mais de 20 campos, essas opções ainda aparecerão como filtros, mas não serão usadas para gerar informações nem estarão disponíveis como opções de detalhamento.
2. Para o Formato numérico, você pode especificar unidades personalizadas para exibição do valor ou definir o valor para exibição como moeda ou porcentagem.
3. Para Casas decimais, selecione o número de casas decimais a serem mostradas para os valores métricos.Por padrão, Tableau Pulse determina automaticamente o número de casas decimais a serem exibidas.À medida que os números aumentam, o Tableau Pulse mostra menos casas decimais.

## Configurar as definições de tempo

As configurações de tempo são opcionais e permitem ajustar as séries temporais e as comparações das métricas para que elas se ajustem aos seus dados.

### Definir um deslocamento de data

Um deslocamento de data altera o ponto final em uma série temporal de métricas de hoje para um dia no passado.Um deslocamento será útil se os dados na fonte de dados da métrica forem atualizados com atraso.Caso contrário, se não houver dados para o ponto final da série temporal, uma métrica mostrará um valor nulo.

Existem dois tipos de deslocamento: fixo e dinâmico.Um deslocamento fixo desloca o final da série temporal para um número especificado de dias.Uma métrica com um deslocamento fixo de 2 dias mostra o período de tempo “2 dias atrás” em vez de “Hoje”.

Um deslocamento de data dinâmico se ajusta automaticamente para mostrar a data mais recente com dados em vez de “Hoje”.Portanto, se a fonte de dados não for atualizada por vários dias, o deslocamento aumentará para continuar mostrando a data mais recente com dados.

1. Para o Deslocamento de data, selecione Fixo ou Dinâmico.
2. Para um deslocamento fixo, insira o número de dias para mudar a série do período.

#### Gravar campos calculados que funcionam com deslocamentos dinâmicos

Se a medida para uma definição de métrica usar um cálculo para agregar vários campos, qualquer um desses campos com um valor nulo para uma data resultará no valor agregado dessa data sendo nulo.Um deslocamento dinâmico ignora datas que têm um valor nulo para encontrar a data mais recente com dados.

Para garantir que o Tableau Pulse não ignore datas que tenham dados, use uma instrução IF no cálculo para identificar quaisquer datas que tenham pelo menos um campo não nulo e, em seguida, aplique a função ZN (zero se nulo).A função ZN transforma os valores nulos em zeros para que possam ser agregados com os outros campos que têm dados, e o deslocamento dinâmico identifica essa data como tendo dados.Para obter mais informações sobre essas funções, consulte [Funções numéricas (ZN)](https://help.tableau.com/current/pro/desktop/pt-br/functions_functions_number.htm#zn) e [Funções lógicas (IF)](https://help.tableau.com/current/pro/desktop/pt-br/functions_functions_logical.htm#if).

### Definir a granularidade mínima

A granularidade mínima controla as opções de tempo disponíveis quando os usuários filtram as métricas.Dessa forma, os usuários não podem selecionar opções que não contenham dados.

1. Para a Granularidade mínima de tempo, selecione uma granularidade maior se unidades menores, como dia ou semana, não fizerem sentido com base nos seus dados.

### Personalizar a comparação

1. Para Comparação de tempo > principal, selecione Período anterior para comparar com o dia, semana, mês, trimestre ou ano anterior ou selecione Ano anterior para comparar com o mesmo intervalo de tempo de um ano atrás.A comparação de tempo principal é exibida em resumos e informações e no cartão de visão geral da métrica.
2. Para Comparação de tempo > Secundário, se você não quiser que as métricas mostrem uma comparação secundária, selecione Nenhum.A comparação secundária aparece além da principal quando comparação em uma página de exploração de insights da métrica.

#### Definir uma comparação diária personalizada

Uma comparação diária personalizada permite que você substitua a comparação padrão para métricas que têm um intervalo de tempo de "Hoje" ou "Ontem".Uma comparação personalizada requer dois campos em sua fonte de dados: a comparação diária personalizada e a data de referência.A data de referência define quais datas mostram uma comparação personalizada, e a comparação diária personalizada fornece as datas alternativas.Os campos para a data de referência e a comparação diária personalizada devem pertencer à mesma tabela na fonte de dados.

Use esta configuração para comparar eventos que não caem em uma data consistente a cada ano.Por exemplo, você pode comparar a Black Friday deste ano com a Black Friday de um ano atrás.Sem uma comparação personalizada, uma métrica mostrando dados de 28 de novembro de 2025 mostra uma comparação do ano anterior com 28 de novembro de 2024.Com uma comparação personalizada, você pode especificar uma comparação diária de 29 de novembro de 2024 para a data de referência de 28 de novembro de 2025.Dessa forma, o Tableau Pulse compara dados de vendas do mesmo evento.

1. Para Comparação diária personalizada, selecione um campo de data.Este campo contém as datas alternativas para a comparação diária.
2. Para Data de referência, selecione um campo de data.Este campo determina quais datas mostram uma comparação personalizada.Você pode reutilizar a dimensão de tempo da definição principal, desde que pertença à mesma tabela de dados da comparação diária personalizada.

### Definir um calendário personalizado

O calendário precisa ser definido em sua fonte de dados, e todos os campos do calendário devem pertencer à mesma tabela.Para obter mais informações, consulte [Requisitos de fonte de dados para definições de métricas](#ds-requirement-calendar).

1. Em Calendário, selecione Definir calendário.
2. Selecione os campos na fonte de dados que definem o calendário personalizado.

- Dia do ano (tipo de dados: número)
- Semana do ano (tipo de dados: número)
- Mês do ano (tipo de dados: número)
- Nome do mês (tipo de dados: cadeia de caracteres)
- Trimestre (tipo de dados: número)
- Ano (tipo de dados: número)
- Data de referência (tipo de dados: data)

4. Selecione Aplicar.

## Configurar limites e metas de fonte de dados

Configurar um limite ou uma meta de fonte de dados é opcional.Para obter informações sobre como estruturar sua fonte de dados para metas e limites, consulte [Requisitos de fonte de dados para definições de métricas](#ds-requirement-goals).

Um limite ou uma meta de fonte de dados usa um campo da fonte de dados para mostrar valores de limite ou meta dinâmicos em métricas.Para metas, o Tableau Pulse mostra o progresso de uma métrica em direção ao valor da meta.Se as informações do ritmo para atingir a meta estiverem ativadas, você também verá se a métrica deve atingir a meta até o final do período.Para limites, o Tableau Pulse mostra o quão distante a métrica está do valor limite.

Limites ou metas de fonte de dados aparecem em todas as métricas com base em uma definição.O valor da meta ou do limite será filtrado pelos filtros aplicados a uma métrica se houver dados para esse nível de granularidade.Se não houver dados para valores ou dimensões específicas, o Tableau Pulse exibirá o valor da meta ou do limite para um nível de detalhe mais alto que tenha dados.Esse valor de meta ou limite de nível mais alto pode não ser relevante para a métrica filtrada, portanto, certifique-se de que sua fonte de dados tenha dados com a granularidade adequada.

1. Na etapa Meta e limite, selecione o Tipo.Você pode configurar uma meta ou um limite, mas não ambos.
2. Em Medida, selecione o campo na sua fonte de dados a ser usado para o valor do limite ou da meta.
3. Os limites e as metas de fonte de dados herdam os filtros de definição da definição principal, a menos que esses filtros sejam definidos no editor avançado.Se os filtros de definição não foram herdados, adicione filtros relevantes.
4. Em Agregação, selecione como os dados são agregados para períodos de tempo maiores que a granularidade da meta.
5. Na dimensão Tempo, selecione o campo a ser usado para a série temporal.
6. Em Granularidade mínima, selecione o nível de detalhe representado por cada linha da medida.Métricas com intervalos de tempo menores que essa granularidade não mostram uma meta ou um limite.
7. Se você estiver definindo um limite, para o Intervalo desfavorável, selecione se acima ou abaixo do limite é desfavorável.O intervalo desfavorável é sombreado em vermelho no gráfico da métrica.Quando o valor da métrica agregada cruza esse intervalo, os seguidores recebem um alerta.Para obter mais informações, consulte [Obter alertas do Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_alerts.htm).
8. Para alterar o rótulo de meta ou limite, em Rótulo de meta personalizado, insira um nome.Esse rótulo personalizado aparece no indicador, no gráfico e nas informações de progresso da meta.

### Metas e limites avançados

Para configurar um limite ou uma meta de fonte de dados que use campos calculados, crie uma meta ou um limite avançado.O editor de análise avançada permite que você use o ambiente de criação de visualizações do Tableau para criar cálculos que definem a meta ou o limite.

Com o editor avançado, você pode escrever cálculos usando campos de sua fonte de dados ou escrever cálculos que definam valores numéricos estáticos para metas ou limites.Esses valores estáticos aparecem em todas as métricas com base na definição.Se você definir valores estáticos, poderá usar funções lógicas para definir como os valores correspondem a diferentes condições.Por exemplo, use instruções if para definir metas ou limites que aparecem para valores de filtro específicos.Para obter mais informações sobre como escrever cálculos lógicos, consulte [Funções lógicas](https://help.tableau.com/current/pro/desktop/pt-br/functions_functions_logical.htm).

### Substituições de limites e metas manuais

Um limite ou uma meta manual é um número único que qualquer pessoa com permissão pode definir em uma métrica individual.Se alguém definir um limite ou uma meta manual em uma métrica, o valor substituirá qualquer limite ou meta de fonte de dados.Se a substituição manual for removida, o limite ou a meta da fonte de dados aparecerá novamente.Para saber mais sobre limites e metas manuais, consulte [Definição de limites e metas manuais com o Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_goals.htm).

## Configurar informações

Na guia Informações, os campos abaixo Dimensões de informações são os mesmos campos adicionados como filtros de métricas ajustáveis.O Tableau Pulse usa essas dimensões ao monitorar seus dados para obter informações relevantes, conforme mostrado na visualização de informações.

### Adicionar links de dimensão

Uma página de métrica mostra um gráfico de detalhamento para cada dimensão de informações.Os links de dimensão que você adiciona aparecem neste gráfico de detalhamento, bem como nos gráficos de barras para informações de métricas.Os Viewers podem explorar os links de dimensão clicando nas barras do gráfico.

1. Em Links de dimensão, selecione Adicionar link.
2. Para Dimensão, selecione a dimensão à qual adicionar o link.Você pode selecionar apenas as dimensões que adicionou como filtros de métrica ajustáveis na etapa Definição principal.Isso ocorre porque os filtros de métrica ajustáveis determinam as dimensões de informações para métricas.
3. Para o Texto, insira o rótulo que aparecerá no gráfico para este link.Este texto é o mesmo para todos os membros da dimensão, então escolha um rótulo que faça sentido para cada membro.
4. Para o Link, insira uma URL que comece com `https://`.É possível inserir até três dimensões como variáveis nesta URL para tornar o link dinâmico.
5. Selecione Aplicar para adicionar o link.É possível adicionar até 20 links de dimensão.

### Definir o sentimento

1. Para O valor crescente é, selecione se a mudança é neutra, favorável ou desfavorável.Esta opção controla a cor do valor de alteração: azul para neutro, verde para favorável e vermelho para desfavorável.Também afeta a linguagem usada nas informações que se referem à mudança.

### Ativar ou desativar tipos de informações

Para selecionar quais informações são mostradas para métricas, ative-as ou desative-as.Para obter uma visão geral dos tipos de informações e da plataforma de informações, consulte [A plataforma de informações e os tipos de informações no Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_insights_platform_insight_types.htm).

1. Em Tipos de informações, selecione Ativar ou selecione o menu …, em seguida, selecione Desativar para ajustar os tipos de informações mostradas.Passe o mouse sobre o ícone de informações para obter uma descrição de cada tipo.

#### Métricas correlacionadas

Quando essas informações estiverem ativadas, você precisará selecionar até cinco definições de métricas que podem ser consideradas para correlação com a métrica que você está definindo.As informações de métricas correlacionadas aparecerão apenas para uma métrica designada como candidata a correlação se o coeficiente de correlação entre duas métricas for de 0,7 ou maior.Além disso, a correlação deve ser encontrada no período que a métrica cobre ou sobre o qual você está perguntando, no caso do Tableau Agent no Pulse.

1. Selecione Adicionar candidatos.
2. Na caixa de diálogo Gerenciar candidatos de correlação, selecione as definições de métricas que você deseja que o Tableau Pulse monitore em busca de correlações.Tente selecionar definições de métricas de interesse que ainda não tenham uma relação causal óbvia.
3. Selecione Aplicar quando terminar.

#### Valor discrepante em nível de registro

Quando essas informações estão ativadas, elas exigem configuração adicional.

1. Para o Identificador de registro, selecione um campo nos seus dados que tenha um valor exclusivo para cada registro, por exemplo, ID do pedido.
2. Para o Nome do identificador de registro (opcional), selecione um campo em seus dados que tenha um nome que corresponda ao identificador do registro, por exemplo, Nome do pedido.
3. Para Singular e Plural (opcional), adicione nomes aos registros conforme eles devem aparecer no texto de informações, por exemplo, Pedido e Pedidos.

## Configurar a governança

As configurações de governança para uma definição de métrica são opcionais.

### Certificar a definição

As métricas baseadas em definições certificadas mostram um selo que indica seu status confiável e recomendado.Certifique uma métrica para dizer a outras pessoas que elas podem confiar nesses dados para tomar decisões comerciais.

1. Em Endosso, ative a alternância Definição certificada.

Para certificar uma definição de métrica, você deve ter o recurso de permissão Criar definições de métricas para a fonte de dados à qual a definição está conectada.Certificar uma definição de métrica é uma ação separada da certificação de uma fonte de dados, e a certificação da fonte de dados não aparece nas métricas.Para saber mais sobre fontes de dados certificadas, consulte [Usar certificação para ajudar usuários a encontrar dados confiáveis](https://help.tableau.com/current/online/pt-br/datasource_certified.htm).

### Restringir a edição para definições e limites e metas manuais

Por padrão, qualquer usuário com a função de site correta pode editar ou excluir uma definição de métrica.Todos os usuários podem definir, editar ou excluir limites ou metas manuais para as métricas com base nessa definição.Você pode restringir essas ações a usuários e grupos específicos.Os administradores do Tableau sempre têm permissão para editar porque a função no site lhes concede acesso.

Usuários com a função no site de Creator, Explorer (Administrador de site) ou Explorer (pode publicar) podem editar definições de métricas.Se você conceder acesso a um Viewer para editar uma definição, esse usuário não poderá editar a definição, porque a função do site não permite isso.A capacidade de editar limites e metas manuais não é limitada pela função no site.

1. Em Editar definição ou Editar limites e metas manuais, selecione Qualquer um pode editar.
2. Selecione o botão de alternância Restringir edição.
3. Insira os usuários e grupos a serem adicionados como editores.
4. Selecione Adicionar.
5. Feche a caixa de diálogo Gerenciar editores.

### Salvar a definição da métrica

1. Verifique se as visualizações de métricas e informações estão conforme o esperado e selecione Salvar definição.

O Tableau Pulse cria a definição junto com a métrica inicial com base nessa definição, que não tem filtros de métrica ajustáveis aplicados.Você pode encontrar a sua definição na guia Procurar métricas na página inicial do Tableau Pulse.

## Criar métricas

Depois de criar sua definição de métrica, você será levado à métrica inicial para essa definição.Esta página é exploração de informações para essa métrica.Nela, você pode ver informações com base nas dimensões selecionadas e pode criar mais métricas ajustando filtros.

1. Em uma métrica para sua definição, selecione Filtrar.Os rótulos dos filtros tornam-se interativos.
2. Selecione os botões para alterar as opções de tempo e filtro.
3. Selecione o botão da marca de seleção.Se ainda não existir uma métrica essa combinação de filtros, o Tableau Pulse criará uma.

Para saber como os visualizadores interagem com essas métricas, consulte [Explorar métricas com o Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_explore_metrics.htm).

### Por que o gráfico de uma métrica está incompleto?

Quando você cria métricas com diferentes períodos de tempo, isso pode revelar problemas com seus dados.Se faltarem dados para o período coberto pelo gráfico, o valor da métrica ou o intervalo esperado poderá parecer incompleto.

#### O valor da métrica está incompleto ou ausente

Se o valor da métrica estiver incompleto, isso poderá indicar um problema com os dados ou talvez seja uma consequência normal do período abrangido pelo gráfico.No início do período para uma métrica de período até hoje, o gráfico mostra apenas um único ponto de dados.Se, em vez disso, você quiser ver os 7, 30 ou 90 dias mais recentes de dados, filtre para mostrar uma janela de tempo contínuo.Se não houver dados do período atual, mas de períodos anteriores, a fonte de dados à qual a métrica está conectada poderá ser atualizada com atraso.É possível definir um deslocamento de data para levar em conta esse atraso.

#### O intervalo esperado está incompleto

O intervalo esperado aparece para pontos no gráfico que contêm dados.Em gráficos não cumulativos, tanto o valor da métrica quanto o intervalo esperado estão ausentes para pontos sem dados.Para métricas que mostram um total acumulado, se houver dados para pelo menos dois pontos no período, o gráfico vai mostrar uma linha cumulativa para o valor da métrica, mas os pontos sem dados não terão um intervalo esperado.

Para métricas com um intervalo de tempo trimestral, o trimestre pode começar no meio de uma semana.Se a primeira semana do trimestre for parcial, um intervalo esperado não aparecerá para essa semana.

## Gerenciar seguidores

Para obter informações sobre como adicionar e remover seguidores de métricas, consulte [Seguir métricas e gerenciar seguidores no Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_manage_followers.htm).

## Editar uma definição de métrica

Se sua fonte de dados for alterada e as métricas baseadas nela falharem, edite a definição de métrica para levar em conta essas alterações.Quaisquer alterações feitas na definição afetarão todas as métricas baseadas nela.

1. Abra uma métrica para a definição que você deseja editar.
2. No menu ações, selecione Editar definição.
    
    ![Botão Editar definição](/tableau/current/pt-br/online/pt-br/Img/pulse_edit_definition.png)

### Como a edição de uma definição afeta métricas e metas

Ao editar uma definição, suas alterações podem afetar as métricas com base na definição e as metas com base nessas métricas.

<table class="table--plain"><tbody><tr><th>Campo alterado</th><th>Recurso afetado</th><th>Impacto</th></tr><tr><td>Filtros de definição, filtros métricos ajustáveis</td><td>Métricas</td><td>Se você remover um filtro de métrica ajustável ou adicionar um filtro de definição que exclua um valor usado em um filtro de métrica, as métricas que usam esse filtro não serão excluídas.Seguidores existentes de uma métrica afetada podem ajustar o filtro e adicionar outros seguidores.No entanto, usuários que ainda não são seguidores não podem seguir essa métrica por conta própria.<p>Para fazer com que os usuários não vejam mais métricas baseadas em filtros eliminados, remova os seguidores dessas métricas.Alternativamente, se você quiser se livrar de todas as métricas de uma definição, exclua a definição.</p></td></tr></tbody></table>

## Clonar uma definição de métrica

Se você precisar criar várias definições de métricas semelhantes, clone uma definição existente.A clonagem de uma definição de métrica copia toda a configuração da definição original, exceto a etapa de governança.Como não é possível ter duas definições de métricas idênticas no Tableau Pulse, você deve ajustar a definição clonada antes de salvá-la.

1. Em uma página de definição de métrica, selecione Definição de clone.Você também pode selecionar Definição de clone no menu de ações (⋯) na página de exploração de informações de uma métrica.
2. Na etapa Definição principal da definição clonada, altere pelo menos um dos filtros de medida, agregação, dimensão de tempo ou métrica ajustável.
3. Revise as outras etapas e faça os ajustes necessários.
4. Selecione Salvar.Uma definição clonada não persiste até que você a salve.

## Excluir uma definição de métrica

A exclusão de uma definição de métrica também exclui todas as métricas baseadas nela.

1. Na página inicial do Tableau Pulse, selecione a guia Procurar métricas.
2. Na definição de métrica que você deseja excluir, selecione as ações (...) e selecione Excluir.

## Adicionar métricas a painéis e criar métricas a partir de painéis

Para obter informações sobre o objeto de painel de métrica do Pulse e recomendações para métricas com base em dados do painel, consulte [Trabalhar com métricas e painéis do Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_dashboard.htm).

## Inserir métricas

Você pode usar a Embedding API para inserir as métricas do Tableau Pulse em páginas da Web.Para obter mais informações, consulte [Inserir o Tableau Pulse](https://help.tableau.com/current/api/embedding_api/pt-br/docs/embedding_api_pulse.html).