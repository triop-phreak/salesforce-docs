---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6b16e33d670a93d4580e962e4df737f34ff5d981855aee123863740db66df271
title: Criar com Marcas de densidade (Mapa de variações)
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/buildexamples_density.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/buildexamples_density.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3fd547c88efe9adb825cfc40218e3cb42cfd10f59f64656a9a9ed9defa0b8ac2
description: Build a density mark heatmap to reveal patterns in dense, overlapping data points.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Criar com Marcas de densidade (Mapa de variações)

Use o gráfico de densidade para visualizar padrões ou tendências em dados densos com muitas marcas sobrepostas. O Tableau faz isso ao agrupar marcas sobrepostas e codificá-las por cor com base no número de marcas do grupo.

Os mapas de densidade ajudam a identificar os locais com mais ou menos pontos de dados.

No Tableau, é possível criar um gráfico usando a marca de densidade colocando ao menos uma medida contínua na divisória Colunas e ao menos uma dimensão ou medida na divisória Linhas (ou vice versa), em seguida adicionando um campo ao cartão Marcas.

**Observação**: os gráficos de densidade funcionam melhor quando usados com fontes de dados que contêm muitos pontos de dados.

Os principais elementos de um gráfico de densidade são:

- **Tipo de marca**: densidade
- **Divisórias linhas e colunas**: ao menos uma medida contínua e ao menos uma medida ou dimensão
- **Cartão de marcas**: ao menos uma medida contínua

Os gráficos de densidade usam o tipo de marca de Densidade. Por padrão, o Tableau usa o tipo de marca Automático.

Para mostrar como os gráficos de densidade podem ajudar na compreensão das marcas sobrepostas no Tableau, começaremos com um gráfico de dispersão com um grande número de marcas e o recriaremos como um gráfico de densidade.

Para usar um gráfico de densidade para ver pedidos por data, siga estas etapas:

1. Abra a fonte de dados **Indicadores Mundiais**, na seção **Fonte de dados salvas** da tela inicial.
    
    ![Uma lista de fontes de dados salvas com "Indicadores Mundiais" selecionado.](/tableau/current/pt-br/public/desktop/pt-br/Img/density_world.png)
2. Na pasta Saúde, arraste**Taxa de mortalidade infantil** para a divisória Colunas. O Tableau agrega a medida como uma soma e cria um eixo horizontal.
3. Arraste a medida **Expectativa de vida feminina** até a divisória **Linhas**. Agora você tem um gráfico de dispersão de uma marca.
    
    ![um gráfico de dispersão com uma marca](/tableau/current/pt-br/public/desktop/pt-br/Img/density_onepoint.png)
4. Tanto Mortalidade infantil quanto Expectativa de vida estão agregados como uma **Soma**, em vez de média. Clique com o botão direito do mouse em ambas as medidas para alterar Medida(Soma) para **Média**.
    
    ![o menu Medida (Soma)](/tableau/current/pt-br/public/desktop/pt-br/Img/density_average.png)
5. Arraste a dimensão **País/Região** até **Detalhes** no cartão Marcas.
    
    Agora existem muito mais marcas na exibição. O número de marcas na exibição agora é igual ao número de países distintos neste conjunto de dados. Se passar o mouse sobre uma marca, poderá ver o nome do país, a expectativa de vida feminina e a taxa de mortalidade infantil.
    
    ![um gráfico de dispersão com uma dica de ferramenta](/tableau/current/pt-br/public/desktop/pt-br/Img/density_circlemarks.png)
    
    Criamos um gráfico de dispersão básico, mas há muitas marcas sobrepostas na exibição e é difícil ver onde as elas estão mais densas.
6. No cartão **Marcas**, selecione **Densidade** no menu para tornar este gráfico de dispersão um gráfico de densidade.
    
    O Tableau criou um gráfico de densidade ao sobrepor marcas, chamadas kernels, e codificá-las por cor onde essas kernels eram sobrepostas. Quanto mais pontos de dados sobrepostos, maior a intensidade da cor.
    
    ![Um gráfico de dispersão mostrando a correlação entre a taxa média de mortalidade infantil e a expectativa média de vida feminina.](/tableau/current/pt-br/public/desktop/pt-br/Img/density_bluedensity.png)
    
    Por padrão, o Tableau selecionou uma paleta de cores azul, mas é possível escolher entre dez paletas de cores de densidade ou qualquer paleta de cor existente.
7. Selecione **Cor**, no cartão **Marcas**, e selecione **Luz multicolorida de densidade** no menu.
    
    ![as opções de cores para o tipo de marca de densidade](/tableau/current/pt-br/public/desktop/pt-br/Img/density_colorpalette.png)
    
    Os nomes das paletas de cores indicam se foram criadas para uso em gráficos com fundos escuros ou claros. Como nosso gráfico tem um fundo claro, escolhemos a paleta “Clara”. Isso altera a paleta de cores em seu gráfico. As áreas mais concentradas aparecerão em vermelho, enquanto que as áreas sem marcas sobrepostas aparecerão em verde.
    
    **Observação:** as legendas de cor não estão disponíveis para marcas de densidade.
8. No menu Cor, use o controle deslizante Intensidade para aumentar ou diminuir a vivacidade das marcas de densidade. Por exemplo, aumentar a intensidade ou a vivacidade diminui os pontos de "variação máxima" dos dados, para que mais dados sejam exibidos.
    
    ![Uma paleta de cores de densidade aplicada a uma visualização.](/tableau/current/pt-br/public/desktop/pt-br/Img/density_colors.gif)
9. Selecione **Tamanho,** no cartão Marcas para ajustar o tamanho da kernel de densidade.
    
    ![Aumenta o tamanho de marcas.](/tableau/current/pt-br/public/desktop/pt-br/Img/kernel.gif)

Para obter mais informações, consulte [Alterar o tipo de marca na exibição](https://help.tableau.com/current/public/desktop/pt-br/viewparts_marks_marktypes.htm) e [Criar Mapa de variações que mostram tendência ou densidade no Tableau](https://help.tableau.com/current/public/desktop/pt-br/maps_howto_heatmap.htm).