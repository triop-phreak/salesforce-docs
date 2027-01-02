---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b76410bd31f9ef94871c009c7cce7ab9705e9cdde113d609fce3560dd8cd04bc
title: Criar mapas de eixo duplo (em camadas) no Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/maps_dualaxis.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/maps_dualaxis.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6d189496211427c1c2e65956f45d82abf46eaa96dc1c8a799bd6116f3f2b733e
description: Create dual-axis (layered) maps that overlay two sets of geographic data.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Criar mapas de eixo duplo (em camadas) no Tableau

Este artigo demonstra como criar mapas de eixo duplo (em camadas) no Tableau por meio de vários exemplos. Um mapa de eixo duplo é um mapa com dois conjuntos de dados geográficos sobrepostos um sobre o outro. Por exemplo, um mapa preenchido dos estados americanos com pontos de dados para cada cidade dispostos em camadas sobre ele.

Há três maneiras de criar um mapa de eixo duplo no Tableau:

- [Ao usar os campos de Latitude (gerada) e Longitude (gerada) do Tableau](#generated)
- [Ao usar campos de latitude e longitude personalizados](#customonly)
- [Ao usar uma combinação dos campos de Latitude (gerada) e Longitude (gerada) do Tableau e campos de latitude e longitude personalizados](#custom)

Siga as etapas abaixo para saber como criar um mapa de eixo duplo com cada um desses métodos.

## Criar um mapa de eixo duplo a partir dos campos de Latitude (gerada) e Longitude (gerada) do Tableau

1. Abra o Tableau Desktop.
2. No painel Conectar, em Fontes de dados salvas, conecte-se à fonte de dados **Sample - Superstore**.
3. No painel **Dados**, em Dimensões, clique duas vezes em Estado.
    
    Uma visualização de mapa é criada.
    
    ![Um mapa simples dos Estados Unidos.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_dualaxis1.png)
4. No cartão Marcas, clique na lista suspensa Tipo de marcas e selecione Mapa.
    
    ![Menu suspenso de tipos de marcas com Tipo de mapa selecionado.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_dualaxis2.png)
5. No painel **Dados**, em Medidas, arraste Vendas até Cor no cartão Marcas.
    
    O mapa é atualizado para mostrar a soma de vendas por estado. Os estados com mais vendas são azul-escuro e os com menos vendas são azul-claro.
    
    ![Um mapa simples e preenchido dos Estados Unidos.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_dualaxis3.png)
6. Na divisória **Colunas**, arraste pressionando a tecla Ctrl (arraste pressionando a tecla command no Mac) o campo Longitude (gerado) para copiá-lo e colocá-lo à direita do primeiro campo Longitude.
    
    ![Crie um mapa de eixo duplo.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_dualaxis4.gif)
7. No cartão Marcas, selecione a guia superior **Longitude (gerada)** inferior.
    
    ![Um mapa de eixo duplo com dois cartões de Marcas.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_dualaxis5.gif)
8. No painel **Dados**, em Dimensões, arraste Região até Cor no cartão Marcas.
    
    A exibição de mapa à esquerda é atualizada.
    
    ![Dois mapas dos Estados Unidos lado a lado com diferentes paletas de cores aplicadas.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_dualaxis6.png)
9. Na divisória Colunas, clique com o botão direito do mouse no campo **Longitude (gerada)** à direita e selecione Eixo duplo.
    
    As exibições de mapa agora estão se sobrepondo. Assim, pode ser difícil visualizar o mapa na camada inferior.
    
    ![Um mapa que exibe as vendas por região nos Estados Unidos.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_dualaxis7.png)
10. No cartão Marcas, certifique-se de que a guia Longitude (gerada) inferior esteja selecionada e, em seguida, clique em Cor \> Editar cores.
11. Na caixa de diálogo Editar cores, clique no menu suspenso Paleta, selecione Cinza e clique em OK.
    
    Observe que as cores do mapa são atualizadas.
    
    ![Um mapa de eixo duplo dos Estados Unidos exibindo vendas por região.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_dualaxis8.png)
12. No cartão Marcas, clique em Cor novamente.
13. Na caixa de diálogo suspensa Cor, em Opacidade, mova o controle deslizante para 75%, aproximadamente.
    
    ![Formate as cores de um mapa de eixo duplo.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_dualaxis9.gif)

O mapa de eixo duplo (em camadas) está completo. Para cada região, agora é possível visualizar quais estados possuem mais vendas.

**Dica**: para alterar qual mapa aparece na parte superior, reorganize os campos Longitude (gerado) na divisória Colunas.

![Um mapa com eixo duplo.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_dualaxis10.gif)

## Criar um mapa de eixo duplo a partir de campos de latitude e longitude personalizados

Se a fonte de dados contém campos de latitude e longitude personalizados, é possível usá-los em vez dos campos de Latitude (gerada) e Longitude (gerada) do Tableau para criar um mapa de eixo duplo. Siga as etapas abaixo para saber como.

1. Abra o Tableau e se conecte com uma fonte de dados com valores de latitude e longitude personalizados.
2. Navegue até uma nova planilha.
3. No painel **Dados**, clique com o botão direito do mouse no campo de latitude personalizado e selecione Função geográfica > Latitude.
    
    ![Um menu de contexto do campo Medida com a Função geográfica de latitude aplicada.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_dualaxis27.png)
    
    Observe que a função geográfica Latitude pode já estar atribuída ao campo.
4. No painel **Dados**, clique com o botão direito do mouse no campo de longitude personalizado e selecione Função geográfica > Longitude.
    
    Observe que a função geográfica Longitude pode já estar atribuída ao campo.
5. Do painel **Dados**, arraste o campo de latitude personalizado até a divisória Linhas.
6. Do painel **Dados**, arraste o campo de longitude personalizado até a divisória Colunas.
7. Do painel **Dados**, em Dimensões, arraste um campo geográfico até Detalhe no cartão Marcas.
    
    Neste exemplo, o campo geográfico, País (Nome), é usado.
    
    ![Um mapa do Japão com um ponto azul no meio.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_dualaxis29.png)
8. No cartão Marcas, clique na lista suspensa Tipo de marcas e selecione Mapa.
    
    ![Menu suspenso de tipos de marcas com Tipo de mapa selecionado.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_dualaxis2.png)
    
    O mapa é atualizado para um mapa preenchido.
9. Na divisória Linhas, Ctrl + Clique (Command-Clique no Mac) e arraste o campo de latitude personalizado até a direita. Isso copia o campo.
    
    Um segundo mapa idêntico é criado e o cartão Marcas é atualizado para incluir três guias. A guia do meio é para o mapa de cima e a guia de baixo é para o mapa de baixo.
    
    ![Um mapa de dois eixos do Japão, com um mapa em cima do outro.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_dualaxis30.png)
10. No cartão Marcas, clique na guia inferior e remova o campo geográfico ao arrastá-lo para fora do cartão.
11. Do painel **Dados**, arraste um novo campo geográfico até Detalhe no cartão Marcas.
    
    Neste exemplo, Aeroporto (Cidade) foi usado.
    
    ![Um mapa de dois eixos do Japão, com um mapa em cima do outro. Um mapa é preenchido e o outro é um mapa de pontos.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_dualaxis31.png)
12. No cartão Marcas, clique em Cor e selecione uma cor para as marcas. Neste exemplo, a cor laranja é usada.
13. Na divisória Linhas, clique com o botão direito do mouse no campo de latitude personalizado à direita e selecione Eixo duplo.
    
    Os dois mapas agora estão combinados.
    
    ![Um mapa de eixo duplo exibindo a localização de 41 pontos de dados no Japão.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_dualaxis32.png)

## Criar um mapa de eixo duplo a partir de uma combinação de campos de latitude e longitude gerados e personalizados

Siga as etapas em cada cenário para saber como criar um mapa de eixo duplo a partir de campos de latitude e longitude gerados e personalizados.

* * *

### Práticas recomendadas para a criação de mapas de eixo duplo com dois conjuntos de campos de latitude e longitude:

- Os campos de Latitude (gerada) e Longitude (gerada) devem ser colocados nas divisórias Colunas e Linhas.
- Os campos de latitude e longitude personalizados devem ser colocados em Detalhe no cartão Marcas e, em seguida, convertidos em dimensões. Para obter mais informações, consulte [etapas 11 e 12](#dimension) no Cenário 1.
- Os campos de latitude e longitude personalizados devem ser atribuídos às funções geográficas de Latitude e Longitude. Para obter mais informações, consulte [Atribuir funções geográficas](https://help.tableau.com/current/public/desktop/pt-br/maps_geographicroles.htm).
- Ao unir fontes de dados, use uma união de colunas do tipo Full Outer. Para obter mais informações, consulte [Unir colunas de dados](https://help.tableau.com/current/public/desktop/pt-br/joining_tables.htm).

* * *

### Cenário 1: usar campos de latitude e longitude gerados e personalizados a partir de uma fonte de dados única

1. Abra o Tableau Desktop e se conecte com uma fonte de dados.
    
    Neste exemplo, uma planilha do Excel que contém nomes de países e de cidades, além de colunas de latitude e longitude personalizadas com as localizações de aeroportos de todo o mundo, é usada.
    
    ![Uma tabela exibindo dados do aeroporto, abrangendo código IATA, nome, cidade, país e coordenadas geográficas.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_dualaxis12.png)
2. Navegue até uma nova planilha.
    
    Observe que, no painel Dados, em Medidas, há dois conjuntos de campos de latitude e longitude: os campos de latitude e longitude personalizados da fonte de dados e os campos de latitude e longitude gerados que o Tableau cria a partir dos campos geográficos.
    
    ![Medidas no painel de dados, mostrando quatro medidas com campos geográficos aplicados.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_dualaxis13.png)
3. Do painel **Dados**, em Medidas, arraste Longitude (gerada) até a divisória Colunas.
4. Do painel **Dados**, em Medidas, arraste Latitude (gerada) até a divisória Linhas.
5. Do painel **Dados**, em Dimensões, arraste uma localização geográfica até Detalhe no cartão Marcas.
    
    Neste exemplo, **País (Nome)** é usado. Uma visualização de mapa é criada com um ponto de dados para cada país na fonte de dados.
    
    ![Um mapa simples de pontos do mundo.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_dualaxis11.png)
6. No cartão Marcas, clique na lista suspensa Tipo de marcas e selecione Mapa.
    
    ![Menu suspenso de tipos de marcas com Tipo de mapa selecionado.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_dualaxis14.png)
7. Na divisória Linhas, Ctrl + Clique (Command-Clique no Mac) e arraste o campo Latitude(gerada) até a direita. Isso copia o campo.
    
    Um segundo mapa idêntico é criado e o cartão Marcas é atualizado para incluir duas guias rotuladas de Latitude (gerada). A guia de cima é para o mapa de cima e a guia de baixo é para o mapa de baixo.
    
    ![Adicione um eixo duplo a um mapa.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_dualaxis15.gif)
8. No cartão Marcas, clique na **guia Latitude (gerada)** inferior e remova País (nome).
    
    ![Um mapa com eixo duplo.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_dualaxis16.gif)
9. Do painel Dados, em Medidas, arraste o campo de **Latitude** personalizado até Detalhe no cartão Marcas.
10. Do painel Dados, em Medidas, arraste o campo de **Longitude** personalizado até Detalhe no cartão Marcas.
11. No cartão Marcas, clique com o botão direito do mouse no campo de **Latitude** personalizado e selecione Dimensão.
12. Repita a etapa 11 para o campo de **Longitude** personalizado.
    
    ![Converter uma medida em uma dimensão.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_dualaxis17.gif)
13. No cartão Marcas, clique em Cor e, em seguida, selecione uma nova cor.
    
    Neste exemplo, a cor laranja é usada.
14. Na divisória Linhas, clique com o botão direito do mouse no campo Latitude (gerada) à direita e selecione Eixo duplo.
    
    ![Menu suspenso do campo Latitude com opção para Eixo duplo.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_dualaxis18.png)
    
    Os dois mapas agora estão combinados. É possível filtrar a exibição se necessário ou ampliar uma área em particular.
    
    ![Mapa de pontos dos Estados Unidos.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_dualaxis19.png)

#### Verifique seu trabalho! Assista às etapas 2 a 14 abaixo:

![Crie um mapa de eixo duplo.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_dualaxis20.gif)

* * *

### Cenário 2: unir dados espaciais a uma fonte de dados independente e plotar os dados de ambos no mesmo mapa

1. Abra o Tableau Desktop e se conecte com dados espaciais. Para obter mais informações, consulte [Conectar-se a arquivos espaciais](https://help.tableau.com/current/public/desktop/pt-br/maps_shapefiles.htm#Connect).
    
    Neste exemplo, um arquivo de forma com dados de polígonos para os estados americanos é usado.
2. Na página Fonte de dados, no painel Conexões, clique em Adicionar.
3. Conecte-se a outra fonte de dados.
    
    Neste exemplo, uma planilha do Excel com colunas de latitude e longitude personalizadas é usada.
4. Una a nova fonte de dados aos dados espaciais por meio de uma união de colunas do tipo Full Outer. Para obter mais informações sobre como unir colunas de dados, consulte [Unir colunas de dados](https://help.tableau.com/current/public/desktop/pt-br/joining_tables.htm).
    
    Neste exemplo, a planilha do Excel é unida ao arquivo de forma por meio de colunas que contêm nomes de estados de cada fonte de dados.
    
    ![Uma junção externa completa de duas fontes de dados.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_dualaxis21.png)
5. Navegue até uma nova planilha.
    
    Observe que, no painel Dados, há dois conjuntos de Dimensões e dois conjuntos de Medidas: um para cada uma das fontes de dados.
6. Do painel **Dados**, em Medidas, arraste Latitude (gerada) até a divisória Linhas.
7. Do painel **Dados**, em Medidas, arraste Longitude (gerada) até a divisória Colunas.
    
    Um mapa em branco é criado.
8. Do painel **Dados**, arraste o campo Geometria da fonte de dados espaciais ou um campo geográfico da fonte de dados Excel até Detalhe no cartão Marcas.
    
    O campo escolhido se torna a camada inferior de dados. Por exemplo, se você tem dados de polígono no arquivo espacial, use o campo Geometria para que a camada inferior seja de polígonos preenchidos. Se você tem geometrias lineares no arquivo espacial, use um campo geográfico da fonte de dados Excel e formate o mapa para ser um mapa preenchido ou de pontos.
    
    Neste exemplo, o campo **Geometria** do arquivo de forma é usado. O mapa é atualizado para um mapa preenchido dos Estados Unidos.
    
    ![Um mapa preenchido dos Estados Unidos.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_dualaxis22.png)
9. Na divisória Linhas, Ctrl-clique (Command-clique no Mac) e arraste o campo Latitude (gerada) à direita. Isso copia o campo.
    
    Um segundo mapa idêntico é criado e o cartão Marcas é atualizado para incluir duas guias rotuladas de Latitude (gerada). A guia de cima é para o mapa de cima e a guia de baixo é para o mapa de baixo.
10. No cartão Marcas, clique na **guia Latitude (gerada)** inferior e remova o campo geográfico.
    
    Neste exemplo, COLLECT(Geometry) é removido.
    
    ![Um mapa com eixo duplo.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_dualaxis23.gif)
11. No painel **Dados** , em Medidas, clique com o botão direito do mouse no campo de latitude personalizado e selecione Função geográfica > Latitude. Para obter mais informações, consulte [Atribuir funções geográficas](https://help.tableau.com/current/public/desktop/pt-br/maps_geographicroles.htm).
12. No painel **Dados** , em Medidas, clique com o botão direito do mouse no campo de longitude personalizado e selecione Função geográfica > Longitude.
13. Do painel **Dados**, em Medidas, arraste o campo de latitude personalizado até Detalhe no cartão Marcas.
    
    Neste exemplo, o campo de latitude personalizado é chamado de Y.
14. Do painel **Dados**, em Medidas, arraste o campo de longitude personalizado até Detalhe no cartão Marcas.
    
    Neste exemplo, o campo de longitude personalizado é chamado de X.
    
    ![Um cartão de Marcas com opções para dois eixos.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_dualaxis25.png)
15. No cartão Marcas, clique com o botão direito do mouse no campo de latitude personalizado e selecione Dimensão.
16. Repita a etapa 13 para o campo de longitude personalizado.
    
    ![Converter uma medida em uma dimensão.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_dualaxis24.gif)
17. No cartão Marcas, clique em Cor e, em seguida, selecione uma nova cor.
    
    Neste exemplo, a cor laranja é usada.
18. Na divisória Linhas, clique com o botão direito do mouse no campo Latitude (gerada) à direita e selecione Eixo duplo.
    
    Os dois mapas agora estão combinados. É possível filtrar a exibição se necessário ou ampliar uma área em particular.
    
    ![Um mapa de eixo duplo dos Estados Unidos. Um com o tipo de marca Mapa e o outro com o tipo de marca Automático.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_dualaxis26.png)

#### Verifique seu trabalho! Assista às etapas 1 a 18 abaixo:

![Crie um mapa de eixo duplo.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_dualaxis27.gif)

## Consulte também

[Criar um mapa de eixo duplo de dados espaciais](https://help.tableau.com/current/public/desktop/pt-br/maps_shapefiles.htm#dual)

[Unir colunas de dados](https://help.tableau.com/current/public/desktop/pt-br/joining_tables.htm)

[Arquivo espacial](https://help.tableau.com/current/public/desktop/pt-br/examples_spatial_files.htm)

[Atribuir funções geográficas](https://help.tableau.com/current/public/desktop/pt-br/maps_geographicroles.htm)