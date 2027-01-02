---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b5df7745fc0f733f76daf1ed4ac24d378cf28fc920f788a207e5dd8a9dbc4573
title: Introdução ao mapeamento com o Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/buildexamples_maps.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/buildexamples_maps.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 98e979d1ca9383f77930bd7a4d1dee8551662dbb59e44823a638fd0e8db241ae
description: Get started mapping in Tableau by connecting, joining, and formatting geographic data into a map view.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Introdução ao mapeamento com o Tableau

Este tutorial é um passo a passo das tarefas mais comuns no processo de criação de mapas no Tableau.

Você aprenderá a unir e conectar-se à dados geográficos, a formatar esses dados no Tableau, a criar hierarquias de locais, a criar e apresentar uma visualização de mapa básica e a usar importantes recursos de mapeamento ao longo do processo.

Se esta é a primeira vez que cria mapas com o Tableau, está no lugar certo.

## Etapa 1: conectar-se aos dados geográficos

Dados geográficos têm muitas formas e formatos. Ao abrir o Tableau Desktop, a página inicial mostra os conectores disponíveis no painel **Conectar**. É com eles que você se conectará aos dados.

Trabalhe com dados geográficos ao se conectar a arquivos espaciais ou a dados de localização armazenados em planilhas, arquivos de texto ou servidores.

Arquivos espaciais, como shapefile ou geoJSON, contêm geometrias (pontos, linhas ou polígonos), enquanto os arquivos de texto e planilhas contêm localizações específicas, nomeadas ou em coordenadas de longitude e latitude, que, quando levadas ao Tableau, se conectam à codificação geográfica do programa (geometrias armazenadas a qual seus dados fazem referência).

Para obter uma lista completa das conexões permitidas pelo Tableau, consulte [Conexões de dados](https://www.tableau.com/pt-br/products/desktop#data-sources-personal) no site do Tableau.

![Painel de conexão do Tableau Cloud.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_getstarted1.png)

Para fins deste tutorial, você se conectará a um arquivo Excel fornecido pelo Tableau Desktop. Ele contém os nomes de locais que o Tableau pode codificar geograficamente. Ao criar uma exibição de mapa, os nomes de locais fazem referência às geometrias armazenadas no Serviço de Mapa do Tableau, com base na função geográfica atribuída ao campo. Você saberá mais sobre as funções geográficas mais adiante neste tutorial.

1. Abra o Tableau Desktop.
2. No painel Conectar, clique em Excel.
3. Navegue até **Documentos** > **Meu repositório do Tableau** > **Fontes de dados** e, em seguida, abra o arquivo **Exemplo - Superloja.xls**.

Assim que estiver conectado à fonte de dados, a sua tela exibirá algo semelhante a isto:

![Tela Fonte de dados do Tableau.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_getstarted2.png)

Chama-se página Fonte de Dados e é onde você pode preparar os seus dados de localização para uso no Tableau.

Estas são algumas das tarefas que você pode realizar na página Fonte de dados, mas não é necessário fazer tudo isso para criar uma exibição de mapa:

- Adicionar mais conexões e unir os seus dados
- Adicionar várias planilhas à sua fonte de dados
- Atribuir ou alterar funções geográficas a seus campos
- Alterar o tipo de dados das suas colunas (de números para cadeias de caracteres, por exemplo)
- Renomear colunas
- Dividir colunas, como um endereço completo em várias colunas para Rua, Cidade, Estado e Código postal

Para obter mais informações sobre a página Fonte de dados e algumas das tarefas que você pode realizar nela, consulte os tópicos na seção [Configurar fontes de dados](https://help.tableau.com/current/public/desktop/pt-br/datasource_prepare.htm).

## Etapa 2: unir colunas de dados

Seus dados são frequentemente mantidos em várias fontes de dados ou planilhas. Desde que essas fontes de dados ou planilhas tenham uma coluna em comum, você pode uni-las no Tableau. A união de colunas é um método de combinação de dados relacionados nesses campos comuns. O resultado da combinação de dados por união de colunas é uma tabela virtual, que normalmente se estende horizontalmente, adicionando colunas de dados.

A união de colunas é frequentemente necessária em dados geográficos, especialmente em dados espaciais. Por exemplo, você pode unir um arquivo KML que contém geografias personalizadas para distritos escolares no Oregon, Estados Unidos, a uma planilha do Excel que contém informações demográficas sobre esses distritos escolares.

Para este exemplo, você unirá duas planilhas na fonte de dados Sample-Superstore.

1. À esquerda da página Fonte de dados, em Planilhas, clique duas vezes em Pedidos.
2. Em Planilhas, clique duas vezes em Pessoas.
    
    O Tableau cria uma união interna entre duas planilhas, usando a coluna Região de ambas planilhas como campo de união. Agora, há uma pessoa de vendas atribuída a cada localização na sua fonte de dados, bem como às regiões.
    
    ![Crie uma união de dados no painel de fonte de dados.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_getstarted3.gif)
    
    Para editar esta união de colunas, clique no ícone de união (os dois círculos). Você pode editar a união na caixa de diálogo aberta. Para obter mais informações sobre a união de colunas de dados no Tableau, consulte [Unir colunas de dados](https://help.tableau.com/current/public/desktop/pt-br/joining_tables.htm).
    
    ![A caixa de diálogo de união com opções de união permite que os usuários definam como as tabelas são unidas.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_getstarted4.png)

## Etapa 3: formatar os dados geográficos no Tableau

Após configurar suas fontes de dados, talvez seja necessário preparar seus dados geográficos para uso no Tableau. Nem todos esses procedimentos serão sempre necessários para criar uma exibição de mapa, mas são informações importantes para conhecimento em relação à preparação de dados geográficos para uso no Tableau.

Dependendo do tipo de mapa que deseja criar, é necessário atribuir determinados tipos de dados, funções de dados e funções geográficas aos seus campos (ou colunas).

Por exemplo, na maioria dos casos, seus campos de latitude e longitude devem ter um _tipo de dados_ de **número (decimal)**, uma _função de dados_ de **medida** e receberem **Latitude** e **Longitude** como _funções geográficas_. Todos os outros campos geográficos devem ter um _tipo de dado_ de **cadeia de caracteres**, uma _função de dados_ de **dimensão** e receberem as funções geográficas adequadas.

**Observação**: se estiver se conectando a um arquivo espacial, um campo Geometria é criado. Sua função de dados deve ser de medida.

Esta etapa demonstra como formatar seus dados geográficos para atender a esses critérios.

### Alterar o tipo de dados de uma coluna

Na primeira conexão com dados geográficos, o Tableau atribui tipos de dados a todas as suas colunas. Esses tipos de dados incluem Número (decimal), Número (inteiro), Data e Hora, Data, Cadeia de caracteres e Booleano. Às vezes, o Tableau não trata esses dados corretamente e será necessário editá-los. Por exemplo, o Tableau pode atribuir uma coluna Código postal a um tipo de dados de Número (inteiro). Para criar exibições de mapa, seus dados de Código postal devem ter um tipo de dados de Cadeia de caracteres.

Para alterar o tipo de dados de uma coluna:

1. Na página Fonte de dados, clique no ícone de tipo de dados (globo) de Código postal e selecione Cadeia de caracteres.
    
    ![Converta uma função geográfica em uma cadeia de caracteres.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_getstarted5.gif)
    
    Para obter mais informações, consulte [Tipos de dados](https://help.tableau.com/current/public/desktop/pt-br/datafields_typesandroles_datatypes.htm).

### Atribuir funções geográficas a seus dados geográficos

No Tableau, uma _função geográfica_ associa cada valor em um campo a um valor de latitude e longitude. Quando você atribui a função geográfica correta a um campo, o Tableau atribui valores de latitude e longitude a cada local naquele campo ao encontrar uma correspondência já inserida no banco de dados de codificação geográfica instalado. É assim que o Tableau sabe onde plotar suas localizações no mapa.

Quando você atribui uma função geográfica a um campo, como Estado, o Tableau cria um campo Latitude (gerado) e um campo Longitude (gerado).

Às vezes, as funções geográficas são atribuídas ao dados de forma automática, como neste exemplo. É simples identificar se uma função geográfica foi atribuída aos seus dados, pois a coluna incluirá um ícone de globo.

Caso um função geográfica não tenha sido atribuída de forma automática, isso pode ser feito manualmente. Não é necessário para este exemplo, mas é importante aprender como fazer isso para os seus próprios dados.

Para atribuir ou editar uma função geográfica:

1. Na página Fonte de dados, clique no ícone de globo.
2. Selecione Função geográfica e, em seguida, selecione a função que melhor corresponde aos seus dados.
    
    Por exemplo, neste caso, a coluna País não tem uma função geográfica atribuída a ele, portanto a função geográfica País/Região é atribuída.
    
    ![Converta uma cadeia de caracteres em uma função geográfica.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_getstarted6.gif)

**Observação**: há alguns procedimentos que podem ser realizados caso você enfrente dificuldades para atribuir funções geográficas aos seus dados, ou tenha dados não inseridos no servidor de mapa do Tableau. Consulte [Atribuir funções geográficas](https://help.tableau.com/current/public/desktop/pt-br/maps_geographicroles.htm#norecognize).

### Alterar dimensões para medidas

Ao se conectar a dados geográficos, o Tableau também atribui funções de dados a todas as suas colunas. Colunas podem ser _dimensão_ ou _medida_. Na maioria dos casos, as colunas de latitude e longitude devem ser medidas. Para casos especiais, por exemplo, quando você deseja plotar cada localização armazenada nas suas fontes de dados em um mapa sem ter a capacidade de detalhar ou ocultar o nível de detalhe (como de Cidade para Estado), elas podem ser dimensões. Um ótimo exemplo disso é um mapa de [distribuição de pontos](https://help.tableau.com/current/public/desktop/pt-br/maps_howto_pointdistribution.htm).

O restante dos dados geográficos devem ser dimensões.

Não é necessário alterar a função de dados de uma coluna para este exemplo, mas é importante aprender como fazer isso para os seus próprios dados. Fique à vontade para praticar aqui. Você sempre pode desfazer as alterações.

Para alterar a função de dados de uma coluna:

1. Na página Fonte de dados, clique em Planilha 1.
    
    Seu espaço de trabalho é atualizado para ficar assim:
    
    ![Uma planilha do Tableau.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_getstarted7.png)
    
    Isso chama-se planilha, é nela que você criará o seu mapa. À esquerda da tela está o painel **Dados**. Todas as colunas da sua fonte de dados estão listadas como campos neste painel. Por exemplo, País e Estado. Esses campos contêm todos os dados brutos encontrados nas suas colunas. Observe que o Tableau gerou os campos Latitude e Longitude (_Latitude (gerada)_ e _Longitude (gerada)_) já que você atribuiu funções geográficas aos seus dados.
    
    Os campos no painel Dados são divididos em medidas e dimensões. Os campos colocados na seção Dimensões do painel Dados são, frequentemente, dados categorizados, como Data e ID do cliente, sendo que os campos colocados na seção Medidas costumam ser dados quantitativos, como Vendas e Quantidade.
2. No painel **Dados**, em Dimensões, selecione um campo, como ID de linha e arraste-o até a seção Medidas.
    
    ![](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_getstarted8.gif)
    
    O campo é adicionado à seção Medidas e muda de azul para verde. Você acabou de converter uma Dimensão para Medida. Para converter um campo de uma medida para dimensão, arraste o campo da seção Medidas até a seção Dimensões.
    
    Para obter mais informações, consulte [Dimensões e medidas, azul e verde](https://help.tableau.com/current/public/desktop/pt-br/datafields_typesandroles.htm).

## Etapa 4: criar uma hierarquia geográfica

Agora que você está no espaço da planilha, pode criar hierarquias geográficas. Isso não é necessário para criar uma exibição de mapa, mas criar uma hierarquia geográfica acelera o detalhamento dos níveis de detalhes geográficos contidos nos seus dados, na ordem que você especificar.

Para criar uma hierarquia geográfica:

1. No painel Dados, clique com o botão direito do mouse no campo geográfico País e, em seguida, selecione Hierarquia \> Criar hierarquia.
2. Na caixa de diálogo Criar hierarquia que aparece, forneça o nome da hierarquia, como Itens de mapeamento e clique em OK.
    
    Na parte inferior da seção Dimensões, a hierarquia de Itens de mapeamento é criada no campo País.
3. No painel Dados, arraste o campo Estado até a hierarquia e coloque-o abaixo do campo País.
4. Repita a etapa 3 para os campos Cidade e Código postal.
    
    ![Crie uma hierarquia em um campo com uma função geográfica.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_getstarted9.gif)
    
    Ao concluir, a sua hierarquia deve estar na seguinte ordem:
    
    - País
    - Estado
    - Cidade
    - Código postal

## Etapa 5: criar um mapa básico

Agora que você se conectou e uniu suas colunas de dados, formatou seus dados e criou uma hierarquia geográfica, está pronto para iniciar a criação do seu mapa. Comece pela criação de uma exibição de mapa básica.

1. No painel Dados, clique duas vezes em País.
    
    O campo País é adicionado a Detalhe no cartão Marcas, e Latitude (gerada) e Longitude (gerada) são adicionadas às divisórias Colunas e Linhas. Uma exibição de mapa com um ponto de dados é criada. Como uma função geográfica é atribuída a País, o Tableau cria uma exibição de mapa. Se você clicar duas vezes em qualquer outro campo, como uma dimensão ou medida, o Tableau acrescenta esse campo à divisória Linhas ou Colunas, ou ao cartão Marcas, dependendo do que você já tem na visualização. No entanto, os campos geográficos são sempre colocados em Detalhe no cartão Marcas.
    
    Como essa fonte de dados contém somente um país, (Estados Unidos), esse é o único ponto de dados mostrado. Adicione mais níveis de detalhe para ver pontos de dados adicionais. Como você criou uma hierarquia geográfica, isso é fácil.
2. No cartão Marcas, clique no ícone **+** no campo País.
    
    ![Crie um mapa de pontos do Tableau.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_getstarted10.gif)
    
    O campo Estado é adicionado a Detalhe no cartão Marcas e às atualizações de mapa para incluir um ponto de dados para cada estado na fonte de dados.
    
    Se você não criou uma hierarquia, o ícone + no campo País não estará disponível. Nesta caso, para adicionar Estado como outro nível de detalhe, arraste manualmente Estado do painel **Dados** até Detalhe no cartão Marcas.

Parabéns! Agora você tem uma exibição de mapa básica que pode personalizar e elaborar com base nas próximas etapas.

## Etapa 6: alterar pontos para polígonos

O tipo de mapa padrão no Tableau é frequentemente um mapa de pontos. No entanto, quando funções geográficas foram atribuídas aos seus dados geográficos, é fácil mudar esses pontos de dados para polígonos.

**Observação**: os mapas preenchidos não estão disponíveis para cidades ou aeroportos.

1. No cartão Marcas, clique na lista suspensa Tipo de marcas e selecione Mapa preenchido.
    
    ![Altere o tipo de marca para um mapa preenchido a partir do tipo de marca automática.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_getstarted11.gif)
    
    O mapa é atualizado para um mapa de polígono.

## Etapa 7: adicionar detalhes visuais

Você pode adicionar medições e dimensões ao cartão Marcas para adicionar detalhes visuais à sua visualização. Neste exemplo, você adicionará cor e rótulos à visualização.

### Adicionar cor

- Em Medidas, arraste Vendas até Cor no cartão Marcas.
    
    ![Arraste as vendas para colorir e codificar o mapa por cores.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_getstarted12.gif)
    
    Cada estado é colorido por uma soma de vendas. Como vendas é uma medida, uma paleta de cores qualitativa é usada. Se você colocar uma dimensão em cor, então uma paleta de cores categorizada é usada.

### Adicionar rótulos

1. Em Medidas, arraste Vendas até Rótulo no cartão Marcas.
    
    Cada estado é rotulado com soma de vendas. Porém, os números precisam de um pouco de formatação.
2. No painel Dados, clique com o botão direito do mouse em Vendas e selecione Propriedades padrão > Formato de número.
3. Na caixa de diálogo Formato de número padrão exibida, selecione Número (Personalizado) e faça o seguinte:
    
    - Para Casas decimais, insira 0.
    - Para Unidades, selecione Milhares (K).
    - Clique em OK.
    
    Os rótulos e a legenda de cores são atualizados com o formato especificado.
    
    ![Caixa de diálogo de formatação numérica personalizada.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_getstarted13.png)

## Etapa 8: personalizar o mapa em segundo plano

O mapa em segundo plano é tudo que estiver por trás das suas marcas (fronteiras, oceanos, nomes de local etc.). Você pode personalizar o estilo deste mapa, bem como adicionar camadas de mapa e camadas de dados. Além de personalizar os mapas em segundo plano, você pode também conectar seu próprio servidor WMS ou mapa Mapbox. Para obter mais informações, consulte [Utilização dos servidores Web Map Service (WMS)](https://help.tableau.com/current/public/desktop/pt-br/maps_mapsources_wms.htm) e [Usar mapas do Mapbox](https://help.tableau.com/current/public/desktop/pt-br/maps_mapsources_mapbox.htm).

Para personalizar o mapa em segundo plano:

1. Selecione Mapa \> Camadas de mapa.
    
    O painel Camadas de mapa aparece à esquerda do espaço de trabalho. É onde ocorre a personalização do mapa em segundo plano.
2. No painel Camadas do mapa, clique na lista suspensa **Estilo** e selecione Normal.
    
    O mapa em segundo plano é atualizado para ficar assim:
    
    ![Mapa simples dos Estados Unidos preenchido com rótulos.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_getstarted14.png)
3. No painel Camadas de mapa, em Camadas de mapa, selecione Litoral e, em seguida, remova Fronteiras de países/regiões, Nomes de países/regiões, Fronteiras de estados/províncias e Nomes de estados/províncias.
    
    ![Um mapa dos Estados Unidos com dados de vendas para vários estados e o menu Camadas de mapa aberto.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_getstarted15.png)
4. Na parte superior do painel Camadas de mapa, clique em **X** para voltar ao painel **Dados**.
    
    O mapa em segundo plano agora é simplificado para chamar atenção aos seus dados.

## Etapa 9: criar territórios personalizados

Ao criar a exibição de mapa, talvez você queira agrupar as localizações existentes para criar seus próprios territórios ou regiões, como territórios de vendas para a sua organização.

1. No painel Dados, clique com o botão direito do mouse em **Estado** e selecione Criar > Grupo.
2. Na caixa de diálogo Criar grupo, selecione **Califórnia**, **Oregon** e **Washington** e, em seguida, clique em Grupo. Cada grupo que você cria representa um território.
    
    Observação: para selecionar vários estados, pressione Ctrl (ou a tecla Command no Mac) e selecione.
3. Clique com o botão direito do mouse no novo grupo que acabou de criar e selecione Renomear.
4. Renomeie o grupo como Costa oeste.
5. Para o próximo território, selecione Alabama, Flórida, Georgia, Louisiana, Mississippi, Carolina do sul e Texas e, em seguida, clique em **Grupo**.
6. Renomeie este grupo Sul.
7. Para o terceiro território, selecione Connecticut, Delaware, Distrito de Columbia, Main, Maryland, Massachusetts, New Hampshire, New Jersey, New York, Pennsylvania, Rhode Island, Vermont e finalmente West Virginia, em seguida clique em Grupo.
8. Renomeie este grupo como **Costa leste**.
9. Selecione Incluir outro para agrupar os Estados restantes.
10. Renomeie o grupo Outro, Central.
    
    ![Uma caixa de diálogo para editar um grupo de campos chamado "Estado (grupo)"](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_getstarted16.png)
11. Clique em OK.
    
    Um campo Estado (grupo) aparece no painel **Dados** abaixo dos seus outros itens de mapeamento.
12. No painel Dados, arraste Estado (grupo) para Cor no cartão Marcas.
    
    A exibição é atualizada para ficar assim:
    
    ![Um mapa dos Estados Unidos, mostrando os números de vendas por estado e região, incluindo Costa Leste, Sul, Costa Oeste e Outros.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_getstarted17.png)
    
    Observe que cada grupo tem uma cor diferente.
13. No cartão Marcas, clique no ícone Cor e selecione Editar cores.
14. Na caixa de diálogo Editar cores, selecione Atribuir paleta e clique em OK.
    
    As marcas são atualizadas com as novas cores.
    
    ![Um mapa dos Estados Unidos com regiões sombreadas indicando dados de vendas para diferentes territórios.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_getstarted18.png)
15. Em Medidas, arraste Vendas até Dica de ferramenta no cartão Marcas.
    
    Quando você focaliza um Estado, uma dica de ferramenta aparece com as vendas para o estado, entre outras informações. Você aprenderá como editar essa dica de ferramenta posteriormente.
    
    ![Um mapa dos Estados Unidos com Oregon em destaque e uma dica de ferramenta mostrando dados de vendas.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_getstarted19.png)
16. No cartão Marcas, clique no ícone de menos (-) no campo País para detalhar ao nível de Estado.
    
    Se você não criou uma hierarquia, pode arrastar **Estado** da visualização para removê-la. Você pode remover qualquer campo ao arrastá-lo da visualização.
    
    Os Estados não aparecem mais no mapa. Percebeu como a soma das vendas foi atualizada nos rótulos e na dica de ferramenta? Isso é porque agregações de territórios personalizados são computadas no nível do grupo, em vez de separadamente para cada local no grupo. Então, a soma das vendas que você observadas no grupo Costa oeste, por exemplo, serão as vendas totais combinadas para Califórnia, Oregon e Washington.
    
    ![Um mapa dos Estados Unidos que exibe as vendas por região.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_getstarted20.png)

## Etapa 10: criar um mapa de eixo duplo

Até agora, você criou duas exibições de mapa: uma mostra as vendas por estado e a outra mostra as vendas por região. É possível colocar esses mapas em camada, um por cima do outro? Sim! No Tableau, você pode criar um mapa com duas camadas de marcas. No Tableau, isso é chamado um mapa de eixo duplo e costuma ser usado para dispor pontos em camadas sobre os polígonos. Neste exemplo, você colocará dois mapas de polígonos em camadas.

Para criar um mapa de eixo duplo:

1. No painel Dados, arraste Longitude (gerada) até a divisória Colunas e coloque-a à direita do primeiro campo Longitude.
    
    A visualização é atualizada com dois mapas idênticos.
    
    ![Crie um mapa de eixo duplo.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_getstarted21.gif)
    
    Existem três guias no cartão Marcas: uma para cada exibição de mapa e uma para ambas as exibições (todas). É possível usá-las para controlar o detalhe visual das exibições de mapa. A guia Longitude superior corresponde ao mapa à esquerda da exibição e a guia Longitude inferior corresponde ao mapa à direita da exibição.
    
    ![Um mapa de eixo duplo com dois cartões de Marcas.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_getstarted22.gif)
2. No cartão Marcas, selecione a guia superior **Longitude (gerada)** inferior.
3. Em Medidas, arraste Vendas até Cor no cartão Marcas superior de Longitude (gerada).
    
    O mapa à esquerda é atualizado.
4. No cartão Marcas de Longitude (gerada) superior, clique no ícone **+** no campo País para chegar ao nível de Estado.
5. No cartão Marcas, clique em Cor e selecione Editar cores.
6. Na caixa de diálogo Editar cores, clique no menu suspenso Paleta, selecione Cinza e clique em OK.
    
    Neste ponto, seu mapa está assim:
    
    ![Um mapa de eixo duplo dos Estados Unidos, segmentado por regiões e rotulado com a soma das vendas.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_getstarted23.png)
7. Na divisória Colunas, clique com o botão direito do mouse no campo Longitude (gerada) à direita e selecione Eixo duplo.
    
    ![Removendo o segundo eixo de um mapa de eixo duplo.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_getstarted24.gif)
8. No cartão Marcas, selecione a guia inferior Longitude (gerada) inferior.
9. No cartão Marcas de Longitude (gerada) da parte inferior, arraste os campos SUM(Vendas) da exibição para removê-las.
    
    Os rótulos para cada mapa não se sobrepõem mais.
10. No cartão Marcas de Longitude (gerada) da parte inferior, clique em Cor e, em seguida, em Opacidade, insira 50%.
    
    Esta é uma etapa crucial se deseja ser capaz de visualizar o mapa na camada inferior.
    
    A exibição de mapa é atualizada para ficar assim:
    
    ![Um mapa de eixo duplo dos Estados Unidos, segmentado por regiões e rotulado com a soma das vendas.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_getstarted25.png)
    
    Agora, você pode ver o desempenho de cada estado em cada grupo.
11. No cartão Marcas de Longitude (gerada) na parte inferior, clique em Dica de ferramenta.
    
    Uma caixa de diálogo Editar dica de ferramenta é aberta.
12. Copie o texto a seguir e cole-o na caixa de diálogo Editar dica de ferramenta e clique em OK:
    
    Vendas totais da região <Estado (grupo)>: **<SUM(Vendas)>**
    
    A dica de ferramenta é semelhante a:
    
    ![Um mapa do sul dos Estados Unidos com dados de vendas.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_getstarted26.png)
    
    Parabéns! Você criou um mapa de eixo duplo! Precisamos fazer apenas mais um procedimento.
    
    Para obter mais informações sobre os mapas de eixo duplo, consulte [Mapeamento de eixo duplo - Muitas maneiras](https://community.tableau.com/people/sarah.battersby.0/blog/2017/06/24/dual-axis-mapping-many-ways) na comunidade do Tableau.

## Etapa 11: personalizar como outras pessoas interagem com seu mapa

Agora que você criou sua exibição de mapa, pode personalizar o modo pelo qual as pessoas interagem com ela. Por exemplo, você pode desejar que qualquer pessoa possa ampliar ou reduzir o mapa, além de fazer uma panorâmica. Ou talvez queira exibir uma escala? Você pode personalizar essas duas opções e muito mais na caixa de diálogo Opções de mapa.

Para personalizar como outras pessoas interagem com seu mapa:

1. Selecione Mapa \> Opções de mapa.
2. Na caixa de diálogo Opções de mapa exibida, faça o seguinte:
    
    - Selecione Mostrar uma escala de mapa.
    - Desmarque Mostrar pesquisa de mapa.
    - Desmarque Mostrar barra de ferramentas da exibição.
    
    A escala aparece no canto inferior direito do mapa, e o ícone de pesquisa e a barra de ferramentas no canto superior esquerdo do mapa desaparecem. Você ainda pode fazer uma panorâmica e ampliar/reduzir usando os atalhos de teclado. Para obter mais informações, consulte [Exibições ampliada e panorâmica e Selecionar marcas](https://help.tableau.com/current/public/desktop/pt-br/inspectdata_pan_zoom.htm).
    
    E acabamos! Sua exibição de mapa está pronta para ser apresentada ou combinada com outra visualização em um painel. Para obter mais informações sobre painéis, consulte [Criar um painel](https://help.tableau.com/current/public/desktop/pt-br/dashboards_create.htm).

Quer verificar seu trabalho? Baixe [pasta de trabalho de exemplo](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/GetStartedMappinginTableauExampleWorkbook/Sheet1) no Tableau Public.

## Qual o próximo passo?

[Saiba mais sobre os fundamentos da visualização de mapeamento.](https://help.tableau.com/current/public/desktop/pt-br/maps_build.htm)

[Saiba mais sobre os tipos de mapas que você pode criar no Tableau e como criá-los.](https://help.tableau.com/current/public/desktop/pt-br/maps_build.htm#Types)

Procurando conteúdo mais avançado? Consulte [série de mapeamento na Comunidade do Tableau](https://community.tableau.com/people/sarah.battersby.0/content).

Explore [outros conteúdos de Ajuda](https://help.tableau.com/current/public/desktop/pt-br/maps.htm) sobre mapeamento.

Tem uma pergunta ou problema específico? Confira o [Fórum de mapeamento](https://community.tableau.com/community/forums/content?filterID=contentstatus%5Bpublished%5D~category%5Bmaps-geocoding%5D) na Comunidade do Tableau ou pesquise a [Base de dados de conhecimento](https://www.tableau.com/pt-br/support/knowledgebase).