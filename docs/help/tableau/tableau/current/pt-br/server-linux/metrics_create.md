---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e83016c1db57642aab5f7f31284896b53f987c7cfb18ab8ca233c7a9684bc962
title: Criar e solucionar problemas de métricas (descontinuado)
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/metrics_create.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/metrics_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d90eabe0680e69719077b536e716113054f9b331d062ce6c6db227c8a20e520f
description: Create and troubleshoot the retired legacy metrics feature.
products:
  - Tableau Server
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Criar e solucionar problemas de métricas (descontinuado)

## Métricas herdadas descontinuadas

Este artigo é sobre o recurso de métricas herdado do Tableau, que foi descontinuado no Tableau Cloud em fevereiro de 2024 e no Tableau Server versão 2024.2. Em outubro de 2023, o Tableau descontinuou a habilidade de inserir métricas herdadas no Tableau Cloud e no Tableau Server versão 2023.3.

O Tableau Pulse apresenta uma nova maneira de monitorar métricas. Com o Tableau Pulse, as métricas criadas são usadas para gerar informações sobre seus dados. Essas informações de dados são enviados diretamente aos usuários que seguem as métricas, para que possam aprender sobre as alterações em seus dados em seu fluxo de trabalho. Para obter mais informações, consulte [Criar Métricas com o Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm).

Se você tiver métricas herdadas que deseja manter, anote a fonte de dados, a medida e a dimensão de tempo dessas métricas e recrie-as no Tableau Pulse. As métricas herdadas não serão migradas automaticamente para o Tableau Pulse.

As métricas fornecem uma maneira rápida de se manter informado sobre seus dados. Como as métricas são atualizadas automaticamente e exibem seu valor atual na grade e na exibição de lista de seu conteúdo, você pode verificar todos os números importantes de seu interesse em segundos.

![Grade de métricas de lucro com status bom e ruim](/tableau/current/pt-br/server-linux/pt-br/Img/metrics_grid.png)

No nível mais básico, as métricas mostram o valor de uma medida agregada, como a soma das vendas. As métricas mais complexas podem incluir linhas de tempo, comparações e status que fornecem um indicador fácil de entender de seu desempenho em relação a um ponto anterior no tempo ou a um valor que você definiu.

Se você tiver um conjunto de painéis verificados com regularidade, crie métricas para os números que deseja monitorar e acompanhe-os em um só lugar, adicionando-os aos favoritos ou a uma coleção ou criando-os no mesmo projeto. Dessa forma, você não precisa carregar e filtrar os painéis, a menos que queira se aprofundar em seus dados.

## Encontrar métricas em seu site

Existem algumas maneiras de localizar métricas em seu site do Tableau. Para navegar por todas as métricas que você tem permissão para visualizar, navegue até a página Explorar e selecione Todas as métricas no menu de tipo de conteúdo.

Se você está procurando métricas relacionadas a uma determinada exibição ou pasta de trabalho, verifique as métricas conectadas para esse conteúdo. Para ver métricas conectadas para uma exibição, abra a exibição e, em seguida, clique em Observar > Métricas na barra de ferramentas da exibição. As métricas exibidas são ordenadas desde a data de criação mais nova até a mais antiga.

![Barra de ferramentas da exibição e métricas conectadas à exibição](/tableau/current/pt-br/server-linux/pt-br/Img/metrics_connected_view.png)

Para ver as métricas criadas nas exibições de uma pasta de trabalho, abra a pasta de trabalho e clique na guia Métricas conectadas. Você pode classificar essas métricas usando um menu Classificar por.

![Página da pasta de trabalho e métricas conectadas à pasta de trabalho](/tableau/current/pt-br/server-linux/pt-br/Img/metrics_connected_workbook.png)

## Componentes de uma métrica

Os únicos dados necessários para definir uma métrica são uma medida agregada. As métricas são criadas a partir de uma marca em uma vista, e a medida associada a essa marca define a métrica. A medida deve ser agregada, porque uma marca não agregada não mudará com o tempo. Para obter mais informações sobre dimensões e medidas, consulte [Dimensões e medidas, azul e verde](https://help.tableau.com/current/pro/desktop/pt-br/datafields_typesandroles.htm).

Uma métrica pode ser definida opcionalmente por uma dimensão de data e você pode configurar uma comparação e um status para sua métrica. Cada um desses componentes adicionará contexto aos dados apresentados no cartão métrico.

As métricas que possuem apenas uma medida definindo-as aparecerão como um único número. Este número será atualizado quando os dados forem atualizados, mas não haverá linha de tempo no cartão.

![Uma métrica de número único](/tableau/current/pt-br/server-linux/pt-br/Img/metrics_single_number.png)

### Linha do tempo

Quando você seleciona uma marca para definir uma métrica, se a marca tiver uma dimensão de data associada a ela, essa dimensão se torna parte da definição da métrica. As métricas com uma dimensão de data mostram uma linha do tempo e você pode configurar a comparação histórica para a métrica. Por padrão, a comparação histórica é feita com a marca anterior.

Ao abrir uma página de detalhes da métrica, a linha de tempo mostra o valor da medida com base na granularidade da dimensão de data, por exemplo, vendas diárias ou usuários mensais. Focalize os pontos na linha do tempo para ver os valores históricos.

![Linha de tempo dos valores de vendas mensais](/tableau/current/pt-br/server-linux/pt-br/Img/metrics_timeline.gif)

### Comparação

Existem dois tipos de comparações que você pode configurar para métricas: comparações históricas e comparações constantes. Você pode configurar uma comparação histórica apenas se uma métrica tiver uma dimensão de data associada a ela, mas comparações constantes podem ser adicionadas para qualquer tipo de métrica.

Uma comparação histórica é uma comparação relativa entre o valor atual e um número especificado de horas, dias ou outra unidade de tempo anterior. Por exemplo, você pode definir uma comparação entre o valor atual das vendas mensais e o valor de 12 meses atrás. Cada vez que os dados são adicionados a uma métrica, a comparação histórica será ajustada em relação à data ou hora dos novos dados.

![A métrica aumentou 20% em relação ao período de comparação](/tableau/current/pt-br/server-linux/pt-br/Img/metrics_historical_comp.png)

As comparações constantes são para um único valor que não muda conforme novos dados são adicionados. Você pode definir uma comparação para representar um limite para ficar acima, por exemplo, se precisar manter uma taxa de entrega no prazo de 90%. Ou você pode definir uma meta cumulativa que você está trabalhando, por exemplo, uma meta de vendas mensal.

![Métrica de US$ 4.640 acima do valor de comparação](/tableau/current/pt-br/server-linux/pt-br/Img/metrics_constant_comp.png)

### Status

Para métricas com uma comparação constante, você pode definir se estar acima, abaixo ou no valor de comparação é bom, ruim ou neutro. Uma métrica com um status “bom” exibirá uma marca de seleção ao lado do valor de comparação e o cartão da métrica terá uma faixa verde na parte superior. Uma métrica com um status “ruim” exibirá um X próximo ao valor de comparação e o cartão da métrica terá uma faixa vermelha na parte superior. As métricas com um status “neutro” aparecem da mesma forma que as métricas sem um indicador de status; não há ícone ou cor aplicada ao cartão.

![Métricas com status neutro, ruim e bom](/tableau/current/pt-br/server-linux/pt-br/Img/metrics_status.png)

## Criar uma métrica com base em uma exibição

Se você tiver uma função no site de Creator ou Explorer (pode publicar), e você tem o recurso Criar/Atualizar Métrica na pasta de trabalho relevante, poderá criar métricas no Tableau Cloud ou no Tableau Server.

Antes de criar uma métrica, verifique as métricas conectadas para a visualização para certificar-se de que a métrica que você está planejando criar ainda não exista. Em vez de criar uma métrica duplicada, abra a métrica existente e adicione-a como favorita.

### Selecionar a marca para definir sua métrica

1. Acesse a exibição em que deseja criar uma métrica.
2. Na barra de ferramentas da exibição, selecione o botão Observar > Métricas.
    
    ![Barra de ferramentas da exibição com o botão de métricas destacado](/tableau/current/pt-br/server-linux/pt-br/Img/metrics_toolbar.png)
    
    O painel Métricas é aberto.
3. Se o painel mostrar métricas conectadas, selecione o botão Criar para entrar no modo de criação.
4. Selecionar uma marca. Se encontrar um erro, consulte [Quando você não pode criar uma métrica](#when-you-cant).
    
    ![Seleção de uma marca em uma visualização de vários gráficos](/tableau/current/pt-br/server-linux/pt-br/Img/metrics_mark_selection.png)
    
    A medida associada a esta marca define sua métrica. Os filtros aplicados à marca são aplicados à métrica. Se esta marca tiver uma dimensão de data associada a ela, essa dimensão de data também definirá sua métrica, e sua métrica exibirá uma linha de tempo.
    
    O painel Métricas mostra uma prévia da métrica. O valor na visualização é o valor mais recente da métrica, que pode diferir do valor da marca selecionada, se ela não era a mais recente na série de tempo. A visualização é atualizada conforme você tenta diferentes configurações.
    
    ![A visualização das configurações métricas](/tableau/current/pt-br/server-linux/pt-br/Img/metrics_preview.gif)

### Descrever e configurar a métrica

As opções disponíveis para configurar a métrica dependem da marca que você selecionar e do tipo de comparação que você escolher.

1. O campo Nome é pré-preenchido com base na seleção. Você pode dar um nome diferente à métrica. Uma métrica deve ter um nome exclusivo dentro do projeto a que pertence.
2. Em Descrição, digite uma mensagem opcional para ajudar as outras pessoas a entenderem sua métrica. Por exemplo, descreva os filtros aplicados à métrica ou indicar a fonte de dados usada pela métrica.
3. Para o Intervalo de dados (apenas para métricas com uma dimensão de data), selecione uma das opções padrão ou defina um intervalo personalizado. Se a métrica tiver um grande número de marcas, limitar o intervalo de datas pode facilitar a leitura da linha do tempo.
4. Selecione o Tipo de comparação para a métrica: histórica ou constante.
5. Para comparações Históricas:
    
    - Insira o quanto antes você deseja comparar. A unidade de tempo da comparação é igual à granularidade dos seus dados, como horas ou meses.
    - Selecione Mostrar linha de comparação para incluir uma segunda linha para o período de comparação na linha do tempo.
6. Para comparações Constantes:
    
    - Insira o valor com o qual comparar. Não inclua vírgulas ou símbolos neste campo. Para inserir uma porcentagem, simplesmente digite o número sem o sinal de porcentagem, por exemplo, insira 25 em vez de 0,25 para uma meta de 25%. Quando você insere um valor de destino válido, a visualização é atualizada para mostrar o quão acima ou abaixo do destino está o valor atual.
    - Defina o Status da comparação para indicar se estar acima, igual ou abaixo do valor é bom, ruim ou neutro. Por padrão, o status é definido como neutro. Verifique a visualização da métrica para ver como os diferentes status afetam sua métrica.
7. Em Definição > Medida, selecione a medida a ser usada para sua definição a partir do menu suspenso. Esta opção só aparece se a marca selecionada tiver mais de uma medida associada a ela.

![Seleção da medida no menu suspenso](/tableau/current/pt-br/server-linux/pt-br/Img/metrics_disambiguate.png)

### Finalizar sua métrica

1. Em Projeto, selecione Alterar localização para escolher um projeto diferente para a métrica. Por padrão, sua métrica será adicionada ao mesmo projeto ao qual a visualização pertence.
    
    Cada métrica em um projeto deve ter um nome exclusivo. Como o nome e o projeto de uma métrica são inicialmente definidos com base na marca selecionada, você pode entrar em conflito ao tentar salvar sua métrica, se outro usuário já tiver criado uma métrica com base nessa marca. Escolha um projeto ou nome diferente para sua métrica ou, se quiser sobrescrever a métrica existente, consulte [Substituir uma métrica](#overwrite).
2. Clique no botão Criar.
    
    Uma mensagem será exibida com um link para a métrica no projeto em que você a adicionou.
    
    ![Mensagem de sucesso](/tableau/current/pt-br/server-linux/pt-br/Img/metrics_success.png)
3. Verifique se as permissões para sua métrica estão corretas, seguindo as orientações em [Definir permissões](https://help.tableau.com/current/server/pt-br/permissions.htm#set-permissions).
    
    Por padrão, uma métrica herda as permissões do projeto em que foi criada. Qualquer pessoa com acesso à sua métrica poderá ver os dados da métrica, mesmo se não tiver permissão para acessar a exibição conectada ou fonte de dados.

Agora que criou uma métrica, você pode gerenciar a métrica da mesma forma que gerencia outras partes independentes de conteúdo em seu site do Tableau. Embora as métricas sejam criadas com base em uma exibição, elas existem independentemente dela, ao contrário de alertas ou assinaturas acionadas por dados. Você pode mover a métrica para um projeto diferente sem mover a exibição conectada. Para obter informações sobre como gerenciar conteúdo em seu site do Tableau, consulte [Gerenciar conteúdo da Web](https://help.tableau.com/current/pro/desktop/pt-br/qs_content_page.htm).

### Substituir uma métrica

Depois que uma métrica é criada, você pode alterar o nome, a descrição e a configuração da métrica, mas não pode alterar como a métrica é definida. Se quiser alterar os dados que a métrica usa, você deve sobrescrevê-los. Para sobrescrever uma métrica, você precisa ser o proprietário da métrica ou receber o recurso de permissão correto.

1. Para sobrescrever uma métrica, crie uma métrica com o mesmo nome no mesmo projeto da métrica deseja substituir.
    
    A caixa de diálogo Substituir métrica será exibida.
2. Clique no botão Substituir.

Quando você substitui uma métrica, a métrica continua sendo exibida para quem a adicionou aos favoritos, e as alterações realizadas nas permissões da métrica anterior serão aplicadas à nova métrica.

### Quando você não pode criar uma métrica

Se você selecionar uma marca em um gráfico que não é compatível com as métricas, receberá uma mensagem de erro explicando por que não pode criar uma métrica. A tabela abaixo resume esses cenários.

<table class="table--plain"><colgroup><col style="width: 34%;"><col></colgroup><thead><tr><th>Motivo</th><th>Cenários</th></tr></thead><tbody><tr><td>Você não tem as permissões corretas.</td><td><ul><li>O proprietário da pasta de trabalho ou um administrador negou o recurso Criar/Atualizar métrica. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server/pt-br/permissions.htm">Permissões</a>.</li></ul></td></tr><tr><td>Você não pode acessar os dados completos.</td><td><ul><li>A segurança a nível de linha ou os filtros do usuário limitam os dados que você pode ver. Para obter mais informações, consulte <a href="https://help.tableau.com/current/pro/desktop/pt-br/publish_userfilters.htm">Restrição de acesso no nível de linha de dados</a>.</li></ul></td></tr><tr><td>A senha da fonte de dados da pasta de trabalho não está incorporada ou não é mais válida.</td><td><ul><li>A pasta de trabalho solicita uma senha. Para obter mais informações, consulte <a href="https://help.tableau.com/current/pro/desktop/pt-br/publishing_sharing_authentication.htm">Definir credenciais para acessar os dados de trabalho publicados</a>.</li></ul></td></tr><tr><td>Os dados não estão no nível correto de granularidade.</td><td><ul><li>Os dados no gráfico não são agregados. As métricas utilizam agregações, como soma ou média. Para obter mais informações, consulte <a href="https://help.tableau.com/current/pro/desktop/pt-br/calculations_aggregation.htm">Agregação de dados no Tableau</a>.</li><li>Há vários valores por célula de dados, um resultado da combinação de dados. Para obter mais informações, consulte <a href="https://help.tableau.com/current/pro/desktop/pt-br/multipleconnections_troubleshooting.htm">Solucionar problemas da Combinação de dados</a>.</li></ul></td></tr><tr><td>A dimensão de data não é compatível.</td><td><ul><li>O gráfico inclui partes da data e valores de data. Para obter mais informações, consulte <a href="https://help.tableau.com/current/pro/desktop/pt-br/dates_levels.htm">Alterar níveis de data</a>.</li><li>A dimensão de data usa o calendário ISO 8601 em vez do calendário gregoriano padrão. Para obter mais informações, consulte <a href="https://help.tableau.com/current/pro/desktop/pt-br/dates_calendar.htm">Calendário ISO-8601 baseado em semana</a>.</li><li>A dimensão da data é agregada no nível personalizado de Mês / Ano ou Mês / Dia / Ano. Para obter mais informações, consulte <a href="https://help.tableau.com/current/pro/desktop/pt-br/dates_custom.htm">Datas personalizadas</a>.</li></ul></td></tr></tbody></table>

## Editar a configuração de uma métrica

A partir de 2022.2, você pode alterar a configuração de uma métrica. A configuração de uma métrica inclui a comparação, o intervalo de datas e o indicador de status. As opções de configuração disponíveis dependem do tipo de métrica. As métricas com uma linha do tempo permitem definir uma comparação histórica ou uma comparação constante. A métrica de número único suporta apenas uma comparação constante.

A configuração de uma métrica não inclui a definição de métrica (a dimensão de medida e data que gera o valor da métrica). Se você quiser alterar a definição, substitua a métrica por uma nova métrica.

Para editar a configuração de uma métrica, você deve ter o recurso de substituição para a métrica.

1. Abra a página de detalhes da métrica que você deseja editar.
2. Passe o cursor sobre a seção de configuração. Clique em qualquer lugar na seção para entrar no modo de edição.
    
    ![Seção de configuração de métricas ao passar o mouse](/tableau/current/pt-br/server-linux/pt-br/Img/metrics_edit_config.png)
3. Para uma métrica de linha do tempo, defina o intervalo de datas a ser exibido no cartão de métrica e nos detalhes.
4. Selecionar o tipo de comparação Para uma comparação constante, defina um valor de comparação e um status. Para uma comparação histórica, defina com quanto tempo você deseja comparar e escolha se deseja mostrar uma linha de comparação na linha do tempo.
5. Clique em Salvar. Suas alterações de configuração aparecerão para qualquer pessoa que visualizar a métrica.

## Como as métricas se atualizam

Quando uma métrica é atualizada, ela verifica a exibição conectada (a exibição da métrica foi criada a partir de) dos novos dados. Uma atualização não atualiza necessariamente o valor de uma métrica, pois pode não haver alterações nos dados.

As métricas são atualizadas em uma frequência com base no cronograma de atualização de uma extração ou, para dados em tempo real, a cada 60 minutos. O tempo da última atualização é exibido na métrica.

## Corrigir atualizações com falha

Se uma métrica não for capaz de acessar a exibição conectada ou seus dados subjacentes, a atualização falhará. Se a atualização da métrica falhar, você receberá uma notificação, que indica o tempo da falha e a métrica afetada.

Pode ocorrer falha nas atualizações das métricas por um dos seguintes motivos.

- A exibição conectada foi excluída ou modificada.
- As permissões foram alteradas para a exibição conectada.
- A senha da fonte de dados não está mais incorporada ou não é mais válida.
- O proprietário da métrica não tem a função de site necessária para atualizar a métrica. Uma função de site de Creator ou Explorer (pode publicar) é necessária.
- Houve um problema temporário de conectividade, que se resolverá.

Para identificar a causa da falha, analise os detalhes da métrica. Certifique-se de que o proprietário da métrica tenha a função de site necessária para atualizar a métrica. Em seguida, inspecione a Exibição conectada.

![Exibição conectada à métrica destacada em Detalhes da métrica](/tableau/current/pt-br/server-linux/pt-br/Img/metric_details.png)

### Se a exibição conectada ainda estiver listada

Abra a exibição para investigar a causa da falha.

Se a exibição for carregada, verifique se ela inda contém a medida e a dimensão (opcional) de data que definem a métrica.

- Se a exibição parecer inalterada, talvez você não tenha mais permissão para atualizar as métricas dela. O proprietário do conteúdo ou um administrador do Tableau pode alterar o recurso de permissão Criar/Atualizar métrica. Para obter mais informações, consulte [Permissões](https://help.tableau.com/current/server/pt-br/permissions.htm).
- Se a medida não estiver mais presente, a exibição foi modificada, portanto, a métrica não pode se conectar aos dados necessários para atualizar. O proprietário do conteúdo ou um administrador do Tableau pode verificar o histórico de revisão e restaurar versões anteriores. Para obter mais informações, consulte [Exibir histórico de revisões](https://help.tableau.com/current/pro/desktop/pt-br/qs_revision_history.htm#view-revision-history)

Se a exibição não carregar, mas em vez disso solicitar uma senha ou exibir um erro ao conectar-se à fonte de dados, a senha da fonte de dados não está inserida ou não é mais válida. O proprietário do conteúdo ou um administrador do Tableau pode editar a conexão da fonte de dados para incorporar a senha. Para obter mais informações, consulte [Editar conexões](https://help.tableau.com/current/online/pt-br/to_connections_modify.htm).

### Se não houver exibição conectada listada

A exibição foi excluída ou você não tem mais permissão para acessá-la. Entre em contato com o administrador do Tableau para obter assistência.

## Retomar atualizações suspensas

Se uma atualização falhar muitas vezes, ela será suspensa. Você receberá uma notificação se a atualização de sua métrica for suspensa.

Quando uma atualização de métrica é suspensa, o Tableau não tenta mais obter novos dados da métrica. Métricas com atualizações suspensas continuam a apresentar dados históricos.

Se a causa da falha for corrigida, você pode retomar a atualização.

1. Abra a métrica afetada.
2. Na mensagem de aviso, clique em Retomar a atualização.

O Tableau tenta realizar a atualização. Se essa tentativa for bem-sucedida, você receberá uma notificação e a atualização será retomada dentro do cronograma. Se a tentativa não for bem-sucedida, sua atualização permanece suspensa.

Tente substituir a métrica se a exibição conectada ainda estiver disponível. Para obter mais informações, consulte [Substituir uma métrica](#overwrite). Caso contrário, você pode manter a métrica para fazer referência aos dados antigos ou excluir a métrica.

**Observação:** se a atualização da métrica for suspensa porque você não tem a função de site necessária para que ela seja atualizada, não poderá retomar a atualização ou excluir a métrica.

## Métricas aparecem no Tableau Catalog

A partir do 2019.3, o Tableau Catalog está disponível com o Data Management no Tableau Cloud e no Tableau Server. Quando o Tableau Catalog é ativado em seu ambiente, você pode ver métricas na ferramenta de linhagem do Catalog, e métricas afetadas por avisos de qualidade de dados exibem esses avisos. Para obter mais informações sobre Tableau Catalog, consulte "Sobre o Tableau Catalog”, na Ajuda do [Tableau Server](https://help.tableau.com/current/server/pt-br/dm_catalog_overview.htm) ou do [Tableau Cloud](https://help.tableau.com/current/online/pt-br/dm_catalog_overview.htm).

Quando você tem métricas definidas para os números que deseja monitorar, é importante saber se os dados em que as métricas se baseiam são afetados de alguma forma. Você pode usar o Catalog de algumas maneiras para saber isso. Primeiro, os avisos de qualidade de dados definidos nos dados em que sua métrica se baseia são mostrados na métrica. Esses avisos aparecem quando você abre uma métrica no Tableau Mobile e no Tableau Server e Tableau Cloud quando você paira sobre uma métrica na exibição da grade e na página de detalhes métricos, como mostrado abaixo:

![Métrica com aviso de qualidade de dados](/tableau/current/pt-br/server-linux/pt-br/Img/dm_dqw_metrics.png)

Para obter mais informações, consulte "Configurar um aviso de qualidade de dados" na Ajuda do [Tableau Server](https://help.tableau.com/current/server/pt-br/dm_dqw.htm) ou do [Tableau Cloud](https://help.tableau.com/current/online/pt-br/dm_dqw.htm).

Você também pode usar a ferramenta de linhagem no Tableau Catalog para ver as fontes upstream em que a sua métrica se baseia. Ao fazer uma análise de impacto, você pode ver quais métricas são afetadas se uma determinada coluna ou uma tabela é alterada ou obsoleta, ou se determinadas pastas de trabalho são removidas. Incluir métricas na linhagem significa que o Catalog dá uma visão completa das mudanças de impacto que podem ter sobre os ativos em seu ambiente.

![Impacto na linhagem quando filtrada por um campo](/tableau/current/pt-br/server-linux/pt-br/Img/dm_lineage_filter.png)

Para obter mais informações, consulte "Usar linhagem para análise de impacto" na Ajuda do [Tableau Server](https://help.tableau.com/current/server/pt-br/dm_lineage.htm) ou do [Tableau Cloud](https://help.tableau.com/current/online/pt-br/dm_lineage.htm).