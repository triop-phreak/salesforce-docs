---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ee65adf173590d4b59f2123647467b13356061707409c1394fe9a0a4d36d5f01
title: Encontrar a Segunda data com o Tableau Prep
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/prep/prep_tutorial_2nddateA.md
canonical_url: https://help.tableau.com/current/prep/pt-br/prep_tutorial_2nddateA.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 409e994ccc31ed34ffb743bbeb386c64f3d305bddce73016acc8505bc998eb42
description: "tutorial: find the second event date by shaping data in Tableau Prep."
---
[Pular para o conteúdo principal](#main-content)

# Encontrar a Segunda data com o Tableau Prep

Uma necessidade comum na análise é determinar a data que um _segundo_ evento acontece, como quando um cliente fez uma segunda compra (se tornando, então, um cliente recorrente) ou se um motorista recebe uma segunda multa de trânsito.Encontrar a data de um primeiro evento é fácil; é simplesmente a data mínima.Encontrar a segunda data é mais complexo.

Neste tutorial de duas partes, definiremos os dados de infração trânsito e responderemos às seguintes perguntas:

1. Qual foi a duração em dias entre a primeira e a segunda infração de cada motorista?
2. Compare os valores das multas da primeira e da segunda infração.Elas estão correlacionadas?
3. Qual motorista pagou mais no total?Quem pagou menos?
4. Quantos motoristas tinham vários tipos de infrações?
5. Qual foi o valor médio da multa para os motoristas que nunca fizeram autoescola?

No primeiro estágio, usaremos o Tableau Prep Builder para reestruturar os dados para nossa análise.Na segunda etapa,[Análise com a segunda data no Tableau Desktop](https://help.tableau.com/current/prep/pt-br/prep_tutorial_2nddateB.htm), prosseguiremos para a análise noTableau Desktop.

A meta deste tutorial é apresentar vários conceitos no contexto de um cenário da vida real e trabalhar com as opções, sem estabelecer uma que seja a melhor de maneira prescritiva.Ao fim, você deve entender melhor como a estrutura de dados influencia os cálculos e as análises, assim como obter uma maior familiaridade com vários aspectos do Tableau Prep e dos cálculos no Tableau Desktop.

**Observação**: para completar as tarefas neste tutorial, é necessário ter o Tableau Prep Builder (instalado e por navegador) e os dados baixados.Para a segunda parte, você também precisará do Tableau Desktop instalado.  
  
O conjunto de dados é [Traffic Violations.xlsx](https://mkt.tableau.com/PrepTutorials/Traffic%20Violations.xlsx).É recomendado salvá-lo em sua pasta Meu repositório do Tableau Prep > Fontes de dados.

Para instalar o Tableau Prep Builder eTableau Desktopantes de continuar com este tutorial, consulte o[](https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_welcome.htm#)Tableau Desktop[e Guia de implantação do Tableau Prep](https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_welcome.htm#).Caso contrário, é possível baixar o [Tableau Prep](https://www.tableau.com/pt-br/products/prep/download) e[Tableau Desktop](https://www.tableau.com/pt-br/products/desktop/download)avaliações gratuitas.

## Os dados

Para este exemplo, analisamos os dados de infração de trânsito.Cada linha é uma infração.O motorista, a data, o tipo de infração, se o motorista deveria frequentar a autoescola e o valor da multa estão gravados.

![Visualização do conjunto de dados de violações de tráfego](/tableau/current/pt-br/prep/pt-br/Img/prep_tutorial_2d_trafficviolations.png)

## Estrutura de dados desejada

Os dados estão atualmente estruturados de forma que cada linha é uma _infração_.Um motorista com várias infrações aparece em várias linhas, e não há uma maneira simples de dizer qual foi a primeira ou a segunda infração.

Para investigar os infratores recorrentes, queremos um conjunto de dados que separe as datas da primeira e segunda infrações, além das informações associadas a cada uma delas, e cada linha é um _motorista_.

![Visualização da estrutura de dados desejada](/tableau/current/pt-br/prep/pt-br/Img/prep_tutorial_2d_driverLOD.png)

## Reestruturação dos dados

Como fazemos isso com o Tableau Prep?Criaremos o fluxo em estágios, começando por retirar a data da primeira infração, em seguida a segunda e definindo o conjunto de dados final conforme desejado.Certifique-se de que tenha baixado o arquivo Excel ([Traffic Violations.xlsx](https://mkt.tableau.com/PrepTutorials/Traffic%20Violations.xlsx)) para acompanhar.

### Agregação inicial da data da primeira infração

Primeiro, vamos conectar ao arquivo **Traffic Violations.xlsx**.

1. Abra o Tableau Prep Builder.
2. Na tela inicial, clique em Conectar aos dados.
3. No painel Conexões, clique em Microsoft Excel.Navegue até onde você salvou o **Traffic Violations.xlsx** e clique em Abrir.
4. A planilha **Infrações** deverá ser trazida automaticamente para o painel Fluxo.

Para obter mais informações sobre como se conectar a dados, consulte [Conectar a dados](https://help.tableau.com/current/prep/pt-br/prep_connect.htm).

Em seguida, precisamos identificar a data da primeira infração de cada motorista.Usaremos uma etapa Agregação para isso, criando um mini conjunto de dados de **ID do motorista** e **Data mínima da infração**.

Ao usar uma etapa de Agregação no Tableau Prep, qualquer campo que defina o que faz uma linha é um Campo agrupado.(Para nós, é a **ID do motorista**.)Qualquer campo que será agregado e apresentado no nível dos campos agrupados é um Campo agregado.(Para nós, é a **Data da infração**).

1. No painel Fluxo, selecione **Infrações**, clique no ícone de adição ![Um botão com um sinal de mais.](/tableau/current/pt-br/prep/pt-br/Img/prep_addicon.png) e selecione Agregação.
2. Arraste **ID do motorista** até a área para soltar Campos agrupados.
3. Arraste **Data da infração** até a área Campos agregados.A agregação padrão é CNT (contagem).Clique em CNT e altere a agregação para Mínimo.
    
    ![O painel de configuração da etapa agregada mostrando o layout correto dos campos](/tableau/current/pt-br/prep/pt-br/Img/prep_tutorial_2d_aggregation1.png)
    
    Isso identifica a menor data (mais recente), que é a primeira data da infração por motorista.

Para obter mais informações sobre as agregações, consulte [Limpar e formatar dados](https://help.tableau.com/current/prep/pt-br/prep_clean.htm#Group).

1. No painel Fluxo, selecione Agregação 1, clique no ícone de adição ![Um botão com um sinal de mais.](/tableau/current/pt-br/prep/pt-br/Img/prep_addicon.png) e selecione Etapa de limpeza para que possamos limpar a saída da agregação.
2. No painel Perfil, clique duas vezes no nome do campo **Data da infração** e altere-o para **Data da primeira infração**.

_Neste estágio, o painel de fluxo e perfil devem ter esta aparência:_

![Visual do fluxo com três etapas](/tableau/current/pt-br/prep/pt-br/Img/prep_tutorial_2d_flowstate1.png)

No painel Perfil, nesta etapa Limpar, podemos ver que nossos dados agora consistem em 39 linhas e apenas dois campos.Os grupos não usados para agrupamento ou agregação são perdidos.Mas queremos manter algumas das informações originais.Podemos adicionar esses campos ao agrupamento ou à agregação (mas fazer isso altera o nível de detalhe ou requer que os campos sejam agregados) ou unir as colunas desse mini conjunto de dados de volta ao original (adicionando uma nova coluna aos dados originais para a **Data da primeira infração**).Vamos fazer a união de colunas.

1. No painel Fluxo, selecione **Horários**, clique no ícone de adição ![Um botão com um sinal de mais.](/tableau/current/pt-br/prep/pt-br/Img/prep_addicon.png) e selecione Etapa de limpeza.
    
    Certifique-se de focalizar a etapa de Infrações diretamente, não a linha entre ela e a etapa de Agregação.Se a nova etapa de Limpeza for inserida entre os dois em vez de ramificar, use a seta Desfazer na barra de ferramentas e tente novamente.O menu deve indicar _Adicionar_ não _Inserir_.
    
    ![Agregação inicial da data da primeira infração.](/tableau/current/pt-br/prep/pt-br/Img/prep_tutorial2nd_branch.png)

Isso ramifica o fluxo com todos os dados originais.Uniremos as colunas dos resultados da agregação a esta cópia dos dados completos.Ao unir colunas na **ID do motorista**, adicionamos a data mínima da nossa agregação aos dados originais.

1. Selecione a etapa **Limpeza 2**, arraste-a para o início da etapa **Limpeza 1** e solte em Unir colunas.
2. A configuração padrão da união de colunas deve estar correta: uma união de colunas interna em **ID do motorista = ID do motorista**.
    
    ![Uma tabela de dados representa uma união interna de dois conjuntos de dados da ID do motorista, acompanhada por um tipo de união de colunas e um gráfico de barras empilhadas para consolidar os resultados.](/tableau/current/pt-br/prep/pt-br/Img/prep_tutorial_2d_join1.png)

Para obter mais informações sobre uniões, consulte [Unir colunas de dados](https://help.tableau.com/current/prep/pt-br/prep_combine.htm#Join).

Como alguns campos podem ser duplicados durante uma união, como os campos na cláusula de união, é uma boa ideia limpar campos irrelevantes após executar uma união de colunas.

1. No painel Fluxo, selecione **União de colunas 1**, clique no ícone de adição ![Um botão com um sinal de mais.](/tableau/current/pt-br/prep/pt-br/Img/prep_addicon.png) e selecione Adicionar etapa.
2. No painel Perfil, clique com o botão direito do mouse ou Ctrl -clique (MacOS) no cartão para **Driver ID-1** e selecione Remover.
3. Para alterar a ordem do campo, arraste o cartão **Data da primeira infração** entre **ID do motorista** e **Data da infração**, onde você verá a linha preta aparecer.

_Neste estágio, o fluxo deve ter esta aparência:_

![Visual do fluxo com seis etapas](/tableau/current/pt-br/prep/pt-br/Img/prep_tutorial_2d_flowstate2.png)

Observando a grade de dados abaixo, podemos ver nosso novo conjunto de dados combinado.Temos a data da infração mínima (ou seja, a primeira) de cada motorista adicionada a cada linha no conjunto de dados.

![Visualização dos dados com o campo Data da 1ª Infração](/tableau/current/pt-br/prep/pt-br/Img/prep_tutorial_2d_1stdatedatagrid.png)

### Segunda agregação da data da segunda infração

Também é preciso determinar a data da segunda infração.Para isso, devemos filtrar as linhas onde a data da infração é igual a mínima, removendo, então, a primeira data.Em seguida, podemos pegar o mínimo das datas restantes usando outra etapa de agregação, deixando apenas a data da segunda infração, que renomearemos para ficar mais claro.

**Observação**: como queremos usar os dados como estão no momento em **Limpeza 3**, futuramente no fluxo, adicionaremos outra etapa de **Limpeza** para obter a data da segunda infração.Isso deixará o estado atual dos dados em Limpeza 3 disponível posteriormente.

1. No painel Fluxo, selecione **Limpeza 3**, clique no ícone de adição ![Um botão com um sinal de mais.](/tableau/current/pt-br/prep/pt-br/Img/prep_addicon.png) e selecione Etapa de limpeza.
2. Na barra de ferramentas, no painel Perfil, selecione Filtrar valores.Crie um filtro `[Infraction Date] != [1st Infraction Date]`.
3. Remova o campo **Data da primeira infração**.
4. No painel Fluxo, selecione **Limpeza 4**, clique no ícone de adição ![Um botão com um sinal de mais.](/tableau/current/pt-br/prep/pt-br/Img/prep_addicon.png) e selecione Agregação.
5. Arraste **ID do motorista** até a área para soltar Campos agrupados.Arrase **Data da infração** até a área Campos agregados e altere a agregação para Mínimo.
6. No painel Fluxo, selecione **Agregação 2**, clique no ícone de adição ![Um botão com um sinal de mais.](/tableau/current/pt-br/prep/pt-br/Img/prep_addicon.png) e selecione Etapa de limpeza.Renomeie **Data da infração** e **Datada segunda infração**.

_Neste estágio, o fluxo deve ter esta aparência:_

![Exibição do fluxo com nove etapas](/tableau/current/pt-br/prep/pt-br/Img/prep_tutorial_2d_flowstate3.png)

Agora temos nossa data da segunda infração identificada para cada motorista.Para obter todas as outras informações associadas a cada infração (tipo, multa, autoescola) precisamos unir colunas novamente ao conjunto de dados completo.

1. Selecione **Limpeza 5**, arraste-a para o início da etapa **Limpeza 3** e solte em Unir colunas.
2. Novamente, a configuração padrão da união de colunas deve estar correta: uma união de colunas interna em **ID do motorista = ID do motorista**.
3. No painel Fluxo, selecione **União de colunas 2**, clique no ícone de adição ![Um botão com um sinal de mais.](/tableau/current/pt-br/prep/pt-br/Img/prep_addicon.png) e selecione Adicionar etapa.Como não eles são mais necessários, exclua os campos **ID do motorista-1** e **Data da primeira infração**.

_Neste estágio, o fluxo deve ter esta aparência:_

![Exibição do fluxo com onze etapas](/tableau/current/pt-br/prep/pt-br/Img/prep_tutorial_2d_flowstate4.png)

### Criar conjuntos de dados completos para a primeira e a segunda infrações

Antes de continuar, vamos voltar e pensar sobre tudo que temos e como queremos unir todas as informações.O estado final que desejamos é um conjunto de dados que pareça com isto, com uma coluna para **ID do motorista** e colunas para data, tipo, autoescola e montante da multa das primeira e da segunda infração.

![Visualização da estrutura de dados desejada](/tableau/current/pt-br/prep/pt-br/Img/prep_tutorial_2d_driverLOD.png)

Como faremos isso?

Na etapa **Limpeza 3**, temos nosso conjunto de dados completo com uma coluna que repete a data da primeira infração para cada motorista.

![Visualização da grade de dados da etapa Limpeza 3](/tableau/current/pt-br/prep/pt-br/Img/prep_tutorial_2d_clean3grid.png)

Queremos eliminar todas as linhas de um motorista que não está na primeira infração, criando um conjunto de dados de apenas primeiras infrações.Ou seja, queremos mantes apenas as informações de um determinado motorista quando **Data da primeira infração = Data da infração**.Depois de filtrar para manter apenas a linha da primeira infração, podemos remover o campo **Data da infração** organizar os nomes de campo.

De forma semelhante, depois da segunda agregação e união de colunas, teremos nosso conjunto de dados completo com uma coluna para a data da segunda infração.

![Visualização da grade de dados da etapa Limpeza 6](/tableau/current/pt-br/prep/pt-br/Img/prep_tutorial_2d_clean6grid.png)

Podemos executar um filtro semelhante a **Data da segunda infração = Data da infração** para manter apenas a linha das informações para cada segunda infração do motorista.Novamente, podemos remover também a **Data da infração** e organizar os nomes de campo.

Começaremos com o conjunto de dados da primeira infração.

1. No painel Fluxo, selecione **Limpeza 3**, clique no ícone de adição ![Um botão com um sinal de mais.](/tableau/current/pt-br/prep/pt-br/Img/prep_addicon.png) e selecione Etapa de limpeza.
    
    Como na etapa 10 acima, queremos adicionar uma ramificação para a nova etapa de limpeza, não inseri-la entre Limpeza 3 e Limpeza 4.
2. Com essa nova etapa Limpeza selecionada, no painel Perfil, clique em Filtrar valores na barra de ferramentas.Crie um filtro `[1st Infraction Date] = [Infraction Date]`.
3. Remova o campo **Data da infração**.
4. Renomeie os campos **Tipo de infração**, **Autoescola** e **Valor da multa** para que comecem com "1º".
5. Clique duas vezes no nome **Limpeza 7** na etapa do painel Fluxo e renomeie como **1º Robusto**.

Agora para o conjunto de dados da segunda infração.

1. No painel Fluxo, selecione **Limpeza 6**, depois da última união de colunas.
2. Clique em Filtrar valores na barra de ferramentas.Crie um filtro `[2nd Infraction Date] = [Infraction Date]`.
3. Remova o campo **Data da infração**.
4. Renomeie os campos **Tipo de infração**, **Autoescola** e **Valor da multa** para que comecem com "2º".
5. Clique duas vezes no nome **Limpeza 6** na etapa do painel Fluxo e renomeie como **2º Robusto**.

_Neste estágio, o fluxo deve ter esta aparência:_

![Exibição do painel de fluxo com 12 etapas](/tableau/current/pt-br/prep/pt-br/Img/prep_tutorial_2d_flowstate5.png)

### Criar o conjunto de dados completo

Agora que temos esses dois conjuntos de dados com informações completas para a primeira e segunda infração por motorista, podemos unir as colunas novamente na **ID do motorista** e concluir nossa estrutura de dados desejada.

1. Selecione **2º Robusto**, arraste-o para o início do etapa **1º Robusto** e solte em Unir colunas.
2. A cláusula padrão da união de colunas deve estar correta como **ID do motorista = ID do motorista**.
3. Como não queremos soltar motoristas que não possuem uma segunda infração, precisamos torná-la uma união de colunas à esquerda.Na área Tipo de união de colunas, clique na área que não está sombreada do diagrama próximo a **1º Robusto**, tornando uma união de colunas **à esquerda**.
4. No painel Fluxo, selecione **União de colunas 3**, clique no ícone de sinal de mais ![Um botão com um sinal de mais.](/tableau/current/pt-br/prep/pt-br/Img/prep_addicon.png) e selecione Etapa de limpeza.Remova o campo **ID do motorista-1** duplicado.

Os dados estão no estado esperado, então podemos criar uma saída e prosseguir para a análise.

1. No painel Fluxo, selecione a **Limpeza** 6 recém-adicionada, clique no ícone de adição ![Um botão com um sinal de mais.](/tableau/current/pt-br/prep/pt-br/Img/prep_addicon.png) e selecione Adicionar saída.
2. No painel Saída, altere o Tipo de saída para .csv e clique em Procurar.Insira **Infrações do motorista** para o nome e selecione o local desejado antes de clicar em Aceitar para salvar.
3. Clique no botão Executar fluxo![O botão Executar fluxo aparece como uma seta voltada para a direita.](/tableau/current/pt-br/prep/pt-br/Img/prep_run_flow.png) na parte inferior do painel para gerar a saída.Clique em Concluído na caixa de diálogo do status e feche-a.

**Dica**: para obter mais informações sobre as saídas e a execução de um fluxo, consulte [Salvar e compartilhar seu trabalho](https://help.tableau.com/current/prep/pt-br/prep_save_share.htm#Export).

_O fluxo final deve ter esta aparência:_

![Exibição final do fluxo completo](/tableau/current/pt-br/prep/pt-br/Img/prep_tutorial_2d_flowstate6.png)

**Observação**: é possível baixar o arquivo de fluxo completo para verificar seu trabalho: [Driver Infractions.tflx](https://mkt.tableau.com/PrepTutorials/Driver%20Infractions.tflx)

## Resumo

Na primeira etapa desse tutorial, nosso objetivo era pegar o conjunto de dados original e prepará-lo para análise, envolvendo as datas da primeira e da segunda infração.O processo consiste em três fases: 

Identificar as datas da primeira e da segunda infração:

1. Crie uma agregação que mantenha a **ID do motorista** e **Data da infração mínima**.Una as colunas ao conjunto de dados original para criar um "conjunto de dados intermediário" que tenha a data da primeira infração (mínima) repetida em cada linha.
2. Em uma nova etapa, filtre todas as linhas onde a **Data da primeira infração** seja a mesma da **Data da infração**.A partir desse conjunto de dados filtrado, crie uma agregação que mantenha a **ID do motorista** e **Data da infração mínima**.Una as colunas ao conjunto de dados intermediário da primeira etapa.Isso identifica a segunda data da infração.

Crie conjuntos de dados limpos para a primeira e a segunda infração.

1. Volte e crie uma extensão a partir do conjunto de dados intermediário e filtre para manter apenas as linhas onde a **Data da primeira infração** seja a mesma da **Data da infração**.Isso cria um conjunto de dados apenas para a primeira infração.Organize-o removendo campos desnecessários e renomeie todos os campos desejados (exceto **ID do motorista**) para indicar que eles são da primeira infração.Este é o conjunto de dados **1º Robusto**.
2. Organize o conjunto de dados para a data da segunda infração.Limpe os resultados da união de colunas da etapa dois filtrando para manter apenas as linhas onde a **Data da segunda infração** seja a mesma da **Data da infração**.Remova os campos desnecessários e renomeie todos os campos desejados (exceto **ID do motorista**) para indicar que eles são da primeira infração.Este é o conjunto de dados **2º Robusto**.

Combine os dados da primeira e segunda infração em um conjunto de dados:

1. Una as colunas aos conjuntos de dados **1º Robusto** e **2º Robusto**, certificando-se de manter todos os registros do **1º Robusto** para evitar perder quaisquer drivers sem uma segunda infração.

Em seguida, queremos explorar como esses dados podem ser analisados no Tableau Desktop.

### 

Prossiga para [Análise com a segunda data no Tableau Desktop](https://help.tableau.com/current/prep/pt-br/prep_tutorial_2nddateB.htm).

**Observação**: agradecimento especial ao tópico do Workout Wednesday da Ann Jackson [Os clientes gastam mais na primeira ou na segunda compra?](https://www.workout-wednesday.com/2018/06/13/week-24-do-customers-spend-more-on-their-first-or-second-purchase/) e a dica para o Tableau Prep do Andy Kriebel [Retornar a primeira e a segunda data de compra](https://www.vizwiz.com/2018/06/first-second-purchase.html?m=1), que forneceram a inspiração inicial para este tutorial.Clicar nestes links o levará para fora do site do Tableau.A Tableau não pode ser responsabilizada pela exatidão ou pela atualidade de páginas mantidas por provedores externos.Entre em contato com os proprietários se você tiver dúvidas a respeito do conteúdo deles.