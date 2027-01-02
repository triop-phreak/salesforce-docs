---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a09fc017c22131f185cbeffd5f1e7080e2fd090b26df620691533f3539c50a06
title: Localizar coordenadas de imagens de fundo
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/bkimages_coordinates.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/bkimages_coordinates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 01033ae626904fbd14c112890b57817a79caa34fe1722afab7d006abfaa650a2
description: Plot data points on a background image by creating an X/Y coordinate table and joining it to your data.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Localizar coordenadas de imagens de fundo

Em várias situações, talvez você queira mapear os dados em uma imagem de fundo, em vez de um mapa do Tableau. Esse artigo explica como traçar pontos de dados em uma imagem de fundo.

Há várias etapas para esse processo:

1. Crie uma tabela na fonte de dados para as coordenadas X e Y.
2. Conecte à fonte de dados no Tableau Desktop e una a tabela de coordenadas com o resto dos dados.
3. Importe a imagem de fundo e crie a exibição.
4. Anote os pontos na imagem de fundo.
5. Adicione as coordenadas à tabela de coordenadas na fonte de dados.
6. Atualize a fonte de dados no Tableau.

## Etapa 1: criar tabela de coordenadas

Crie uma tabela na fonte de dados que contenha colunas para identificar uma marca exclusiva. Nesse exemplo, há três colunas:

- A primeira coluna contém o identificador exclusivo de cada marca.
- As outras duas colunas são para as coordenadas X e Y.

Após criar as colunas, una a nova tabela de coordenadas com a fonte de dados original. A união é baseada no identificador exclusivo usado na fonte de dados original e na tabela de coordenadas (o identificador que representa uma única marca).

1. Selecione uma escala que seja adequada para a imagem de fundo. Se a largura da imagem for maior que a altura, use X: 0 a 100 e Y: 0 a 50.
2. Para esse exemplo, abra o arquivo Sample Superstore, do repositório do Tableau, no Excel e selecione uma nova planilha.
3. Na nova guia, coloque uma única linha em uma tabela que contenha um dos identificadores únicos e os endpoints X e Y selecionados para as duas escalas.
    
    Nesse caso, a **Subcategoria do produto** é uma coluna em Sample Superstore e um de seus membros é **Tabelas**. O endpoint **X** é **100** e o endpoint **Y** é **50**, pois essa é a escala para a imagem de fundo.
    
    ![Uma tabela exibe informações para subcategorias de produtos.](/tableau/current/pt-br/public/desktop/pt-br/Img/BackgroundImage1_1.png)
4. Altere o nome da guia para **Coords** e salve o arquivo.

## Etapa 2: conectar-se à tabela de coordenadas

1. Em uma nova pasta de trabalho do Tableau, selecione **Conectar a dados**.
2. Na caixa de diálogo **Conectar a dados**, selecione **Microsoft Excel** e, em seguida, clique em **Avançar**.
3. Na página da fonte de dados, faça o seguinte:

- Arraste a planilha Pedidos para a área de União.
- Arraste a planilha Coords para a área de União.
- Clique no ícone de união para modificar a união existente.
- Na caixa de diálogo Unir que é exibida, selecione **Esquerda** e, em seguida, escolha **Subcategoria do produto** para a coluna **Fonte de dados** e **Nome do produto (Coords)** para a coluna **Coords**.
    
    ![Uma tabela de união com uma união à esquerda na Subcategoria do produto e no Nome do produto (Coordenadas).](/tableau/current/pt-br/public/desktop/pt-br/Img/BackgroundImage13_1.png)

5. Feche a caixa de diálogo Unir, em seguida, selecione a folha para acessar uma planilha.

## Etapa 3: importar a imagem de fundo

1. Na nova planilha, selecione **Mapas** > **Imagens de fundo**, **Exemplo - Superloja**. Isso abre a caixa de diálogo Imagens de fundo.
2. Na caixa de diálogo **Imagens de fundo**, clique em **Adicionar imagem**.
3. Na caixa de diálogo **Adicionar imagem de fundo**, navegue até o arquivo e selecione-o.
4. Para **Campo X**, selecione **X** na lista.
    
    **Observação:** caso não veja o campo X na lista, siginifica que você precisa alterar o campo X para que ele seja um número contínuo.  
      
    Para alterar um campo de forma que ele seja um número, clique com o botão direito do mouse no campo **X** no painel Dados e selecione **Alterar tipo de dados** > **Número (Inteiro)**. Para converter o campo de forma que ele seja contínuo, clique com o botão direito do mouse no campo **X** no painel Dados e selecione **Converter em contínuo**.  
      
    Repita essas etapas para o campo **Y**.
5. Na caixa de texto **Direita**, digite **100** (100 é o número usado na tabela de coordenadas).
6. Para **Campo Y**, selecione **Y** na lista.
7. Na caixa de texto **Superior**, digite **50** (50 é o número usado na tabela de coordenadas). Assegure-se de digitar na caixa de texto correta.
    
    ![A caixa de diálogo Adicionar imagem de plano fundo.](/tableau/current/pt-br/public/desktop/pt-br/Img/BackgroundImage3_1.png)
8. Clique em **OK** e em **OK** novamente na caixa de diálogo **Imagens de plano de fundo**. (Desconsidere a configuração **Válida** de **Não** na caixa de diálogo **Imagens de plano de fundo**.)

## Etapa 4: localizar as coordenadas

1. No painel Dados, arraste **X** para a divisória **Colunas** e **Y** para a divisória **Linhas**.
2. Na divisória **Colunas**, clique com o botão direito do mouse em **X** e selecione **Dimensão**.
3. Na divisória **Linhas**, clique com o botão direito do mouse em **Y** e selecione **Dimensão**.
    
    **Observação:** essa etapa é necessária apenas se os campos X e Y tiverem sido levados ao Tableau como Medidas.
    
    A imagem de fundo aparece na exibição.
    
    ![Um painel com uma imagem de fundo.](/tableau/current/pt-br/public/desktop/pt-br/Img/BackgroundImage4_1.png)
4. Clique com o botão direito do mouse no eixo X e selecione **Editar eixo**.
    
    ![A opção Editar eixo em um menu suspenso.](/tableau/current/pt-br/public/desktop/pt-br/Img/BackgroundImage5_0_0.png)
5. Na caixa de diálogo **Editar eixos**, selecione **Fixo** e na caixa de texto **Início**, digite **0** e, na caixa de texto **Fim**, digite **100**.
6. Clique em **OK**.
7. Clique com o botão direito do mouse no eixo Y e selecione **Editar eixo**.
8. Na caixa de diálogo **Editar eixos**, selecione **Fixo** e na caixa de texto **Início**, digite **0** e, na caixa de texto **Fim**, digite **50**.
9. Clique em **OK**.
    
    Agora os eixos iniciam em zero.
    
    ![Uma imagem de fundo de uma planta baixa.](/tableau/current/pt-br/public/desktop/pt-br/Img/BackgroundImage7_1.png)
10. Clique com o botão direito do mouse em qualquer lugar da imagem onde deseja encontrar as coordenadas e selecione **Anotação** > **Ponto**.
    
    Para obter mais informações sobre anotação de marcas ou pontos na exibição, consulte o tópico [Adicionar anotações](https://help.tableau.com/current/public/desktop/pt-br/annotations_annotations_add.htm) na Ajuda do Tableau.
    
    ![Um menu suspenso com opções para anotar um ponto ou uma área.](/tableau/current/pt-br/public/desktop/pt-br/Img/BackgroundImage8_1.png)
11. Na caixa de diálogo **Editar anotação**, clique em **OK**.
12. Repita as etapas 10 e 11 para cada ponto que deseja anotar.
    
    As coordenadas aparecem na imagem de fundo como uma legenda. É possível mover uma legenda para um local no qual ela aparecerá melhor, basta clicar e arrastar. Também é possível redimensionar a legenda arrastando uma das alças de redimensionamento. Além disso, é possível mover um ponto de coordenada para um novo local clicando e arrastando a ponta de flecha. As coordenadas na legenda são alteradas para refletir o novo local.
    
    ![Um retângulo vermelho destaca as coordenadas em uma planta baixa.](/tableau/current/pt-br/public/desktop/pt-br/Img/BackgroundImage10_1.png)
13. Adicione essas coordenadas à planilha Coords no arquivo Excel Exemplo - Superloja e salve as alterações.
    
    ![A tabela exibe subcategorias de produtos e seus respectivos valores X e Y.](/tableau/current/pt-br/public/desktop/pt-br/Img/BackgroundImage11_1.png)
14. No Tableau, selecione **Dados** > **Exemplo - Superloja** > **Atualizar**.
    
    A exibição atualizada mostra marcas nos locais das coordenadas.
    
    Se não quiser continuar a exibir as legendas, é possível selecioná-las e removê-las na imagem de fundo.
    
    ![Uma planta baixa com quatro pontos azuis marcados com coordenadas.](/tableau/current/pt-br/public/desktop/pt-br/Img/BackgroundImage12_1.png)

## Outras ideias

Tente colocar outra Medida na divisória Tamanho e coloque uma Dimensão ou uma Medida em Cor no cartão Marcas. Adicione suas próprias formas personalizadas. Desenvolva análises potentes e exclusivas criando Ações entre essa exibição e suas outras análises.

Se desejar ocultar as escalas X e Y, clique com o botão direito do mouse no respectivo campo na divisória Colunas ou Linhas e desmarque **Mostrar cabeçalho**.

## Consulte também

- [Usar imagens de fundo nas exibições](https://help.tableau.com/current/public/desktop/pt-br/bkimages.htm)
- [Mapas e Análise de dados geográficos no Tableau](https://help.tableau.com/current/public/desktop/pt-br/maps.htm)