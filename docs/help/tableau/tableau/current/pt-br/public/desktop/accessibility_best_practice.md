---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8358c5cb97319914ee5b4e13b581b2c9a3c24e83e4942f413bd3995ebba9a102
title: Práticas recomendadas para criar exibições acessíveis
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/accessibility_best_practice.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/accessibility_best_practice.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d64085c3822b2cd5e9a4318a7ad55b10f63a0939279cf96f71837ccbf79553ed
description: Design guidelines for building WCAG 2.2 AA-compliant Tableau views using color, titles, captions, and layout.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Práticas recomendadas para criar exibições acessíveis

Você criou uma ótima exibição e deseja torná-la mais acessível para que todos os usuários possam ver e entender os dados.

O Tableau oferece suporte a vários controles para criar exibições acessíveis. Esses controles estão alinhados com os requisitos da Seção 508 dos EUA e com as diretrizes de acessibilidade de conteúdo da Web (WCAG 2.2 AA). Verifique se o conteúdo compartilhado do Tableau Cloud ou do Tableau Server segue as etapas em [Criar exibições para acessibilidade](https://help.tableau.com/current/public/desktop/pt-br/accessibility_create_view.htm) e se alinha aos seguintes princípios das WCAG 2.2 AA:

- **Perceptível** - As informações e os componentes de interface do usuário devem ser apresentados aos usuários de modo perceptível. Inclua alternativas de texto e modos diferentes de apresentar o conteúdo.
- **Funcional** - Os componentes de interface do usuário e a navegação devem ser acessíveis para usuários que usam diferentes dispositivos ou métodos para interagir com a exibição.
- **Compreensível** - As informações apresentadas na exibição devem ser compreensíveis para os usuários. Por exemplo, use rótulos e nomes claramente distinguíveis para diferentes elementos da exibição.

Siga as práticas recomendadas descritas neste artigo e em [Criar exibições para acessibilidade](https://help.tableau.com/current/public/desktop/pt-br/accessibility_create_view.htm) para criar exibições acessíveis para todos os usuários quando publicadas no Tableau Server ou Tableau Cloud.

## Manter a simplicidade

**Princípio das WCAG 2.1 AA**: compreensível

Pode haver muitas informações que você deseja comunicar por meio da sua exibição. No entanto, exibições densas podem dificultar a compreensão ou a navegação com um leitor de tela ou teclado. Use as diretrizes a seguir para ajudar a comunicar tudo o que você deseja sem sobrecarregar os usuários com uma exibição complexa.

- Agregue aos dados sempre que possível para ajudar a reduzir o número de marcas exibidas. Além disso, incluir mais de 1.000 marcas na exibição pode fazer com que ela seja renderizada pelo servidor (e não pelo navegador). Exibições renderizadas pelo servidor ainda não são compatíveis com o alinhamento de WCAG.
    
    Os usuários também podem acessar a página Visualizar dados (habilitada por padrão) para analisar os dados subjacentes das marcas ou podem baixar os dados a partir dessa página para exibi-los em um aplicativo acessível.
    
    **Exemplo**: este exemplo mostra duas exibições de gráfico de barras diferentes para ilustrar a diferença entre uma exibição detalhada e uma agregada.
    
    <table><tbody><tr><th style="text-align: left;">Não é facilmente acessível - Excesso de marcas</th><th style="text-align: left;">Mais acessível - Exibição agregada</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/notaccessible_5000marks.png" alt="Gráfico de colunas com 5.000 marcas"></td><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/accessibilitycompliant_aggregated.png" alt="Gráfico de colunas com rótulos de texto e menos marcas"></td></tr><tr><td><ul><li><p>O excesso de detalhes dificulta o entendimento da exibição.</p></li><li><p>A exibição mostra mais de 5.000 marcas e não inclui texto suficiente para indicar o que as marcas diferentes representam.</p></li><li><p>É muito difícil para usuários que precisam de leitores de tela.</p></li></ul></td><td><ul><li><p>Este exemplo mostra a mesma exibição com os dados agregados em um nível mais alto.</p></li><li><p>Os pontos de dados principais ainda estão incluídos, mas agora facilitam a leitura e a compreensão dos usuários.</p></li><li><p>O número de marcas é reduzido de mais de 5.000 para aproximadamente 20.</p></li><li><p>Os usuários ainda podem ler os detalhes subjacentes das marcas ao focar na exibição e pressionar <span class="uicontrol">Enter</span> para abrir a página <span class="uicontrol">Visualizar dados</span>.</p></li></ul></td></tr></tbody></table>
- Considere elementos gráficos simples, como gráficos de barras ou de linhas, que permitem usar texto, cor e formas para adicionar mais contexto à exibição.
- Limite o número de marcas para enfatizar os pontos mais importantes dos dados.

Para obter informações e exemplos sobre como criar esse tipo de exibição, consulte [Manter a simplicidade](https://help.tableau.com/current/public/desktop/pt-br/accessibility_create_view.htm#SimpleAggregated) em [Criar exibições para acessibilidade](https://help.tableau.com/current/public/desktop/pt-br/accessibility_create_view.htm).

## Títulos e legendas

**Princípio das WCAG 2.1 AA:** perceptível, compreensível

Um texto descritivo adequado em títulos e legendas fornece contexto a usuários que empregam tecnologia assistiva e pode ajudá-los a compreender os dados da exibição. Use as diretrizes a seguir e adapte a natureza visual do Tableau para atender às necessidades de todos os usuários.

- Encare as exibições como complementares ao texto que você usa para descrevê-las.
- Use texto em títulos e legendas para descrever as visualizações e o que você está exibindo.
- Use uma linguagem simples e fácil. Evite jargões, acrônimos ou abreviações.
- Não inclua palavras como "imagem de" ou "figura de" nas descrições de texto, pois os leitores de tela, às vezes, incluem essas informações.
- Evite somente letras maiúsculas (por exemplo, em cabeçalhos ou títulos), pois dificultam a leitura.
    
    **Exemplo:** este exemplo mostra dois gráficos de barras diferentes. Um com pouco texto e o outro com títulos e legendas para adicionar contexto
    
    <table><tbody><tr><th style="text-align: left;">Não é facilmente acessível - Pouco texto</th><th style="text-align: left;">Mais acessível - Adicionar texto descritivo para fornecer contexto</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/accessibility_NoTitlesandCaptions.png" alt="Gráfico de colunas com texto mínimo"></td><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/accessibility_MoreTitlesandCaptions.png" alt="Gráfico de colunas com títulos e legendas adicionados"></td></tr><tr><td><ul><li><p>Um título com apenas uma palavra não é descritivo o suficiente.</p></li><li><p>As marcas são diferenciadas por cor e tamanho. Porém, sem texto adicional, o contexto dessas marcas pode ser difícil de entender.</p></li><li><p>Não há legenda ou outro texto explicativo para ajudar a entender esta exibição.</p></li></ul></td><td><ul><li><p>Este exemplo mostra a mesma exibição, mas inclui texto explicativo adicional no título e na legenda.</p></li><li><p>Os mesmos diferenciadores de tamanho e escala de cores de contraste são usados, mas os rótulos são adicionados às marcas da barra para fornecer contexto adicional.</p></li></ul></td></tr></tbody></table>

Para obter informações e exemplos sobre como criar uma exibição que inclui texto para conteúdo, consulte [Mostrar mais texto e torná-lo útil](https://help.tableau.com/current/public/desktop/pt-br/accessibility_create_view.htm#UseText) em [Criar exibições para acessibilidade](https://help.tableau.com/current/public/desktop/pt-br/accessibility_create_view.htm).

## Texto adicional

**Princípio das WCAG 2.1 AA:** perceptível, compreensível

O uso de texto adicional, não apenas títulos e legendas, pode ajudar os usuários a entender o contexto do que você está mostrando, além de ajudar a descrever a relação entre os diferentes controles (por exemplo, legendas e filtros) e os dados.

Use estas diretrizes ao adicionar texto:

- Use texto em cabeçalhos, legendas ou filtros para descrever o controle e suas funções. Além disso, é possível usar zonas de texto em um painel para adicionar contexto às visualizações e descrever o que está sendo exibido.
- Adicione texto alternativo (alt text) às visualizações. O Tableau começou a gerar texto alternativo automaticamente para visualizações no Tableau 23.1. No Tableau 23.2 e posterior, você pode editar o texto alternativo gerado automaticamente para adicionar contexto que você sabe que é importante para seu público.
- Consulte os controles por rótulo, sempre que possível. Por exemplo, a , alteração do rótulo de uma legenda de **Subcategoria** para **Chave de cores para tipo de produto** pode ajudar os usuários a entender a relação entre os controles e os dados.
- Se incluir um texto de link na exibição, use texto que descreva para onde o link redirecionará o usuário. Por exemplo, use texto de link, como “Estatísticas do aquecimento global de 1990 a 2020”. Evite palavras como "Clique aqui", "Mais"ou "Mais informações". Esses exemplos de texto de link são muito genéricos e podem confundir os usuários.
- **Exemplo:** o seguinte exemplo mostra dois gráficos de linha. Uma exibição usa apenas o texto exibido por padrão ao criar uma exibição e uma exibição tem texto adicional que adiciona contexto em toda a exibição para ajudar a transmitir o significado.
    
    <table><tbody><tr><th style="text-align: left;">Não é facilmente acessível - Pouco texto</th><th style="text-align: left;">Mais acessível - Mais texto descritivo</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/accessibility_no_text1.png" alt="gráfico de bolhas com muito pouco texto"></td><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/access_helptextbulbblechart1.png" alt="gráfico de bolhas com título, legendas e mais texto"></td></tr><tr><td><ul><li><p>A exibição usa somente o texto padrão para o título da folha e rótulos padrão para os filtros e a legenda.</p></li><li><p>As marcas são diferenciadas somente por tamanho e cor.</p></li><li><p>Não há legenda ou outro texto explicativo incluído na exibição para ajudar a fornecer contexto.</p></li></ul></td><td><ul><li><p>Este exemplo mostra a mesma exibição, mas inclui texto explicativo adicional.</p></li><li><p>Um texto adicional foi incluído no título e na legenda para explicar a relação das marcas e fornecer mais contexto sobre a exibição.</p></li><li><p>Os rótulos de marca são adicionados para mostrar números de lucro de modo que os usuários não dependam apenas da cor para entender essas informações.</p></li></ul></td></tr></tbody></table>

Para obter informações e exemplos sobre como criar uma exibição que inclui texto adicional para conteúdo, consulte [Mostrar mais texto e torná-lo útil](https://help.tableau.com/current/public/desktop/pt-br/accessibility_create_view.htm#UseText) e [Criar exibições para acessibilidade](https://help.tableau.com/current/public/desktop/pt-br/accessibility_create_view.htm#Edit) em [Criar exibições para acessibilidade](https://help.tableau.com/current/public/desktop/pt-br/accessibility_create_view.htm).

## Cor e contraste

**Princípio das WCAG 2.1 AA:** perceptível, compreensível

Use cores para ajudar a diferenciar marcas na exibição. No entanto, para usuários com deficiência visual, apenas a cor não fornece distinção suficiente. Cores em excesso é especialmente difícil quando há muitas marcas em uma exibição. Use estas diretrizes ao adicionar cor nas suas exibições:

- O Tableau disponibiliza uma paleta de cores para daltônicos que pode ajudar a selecionar as cores adequadas para a sua exibição. Em qualquer paleta de cores, tente fornecer contraste suficiente e atribua cores diferentes no espectro claro-escuro.
- Em marcas de linha, use opções adicionais, como formas, tamanho e rótulos, para ajudar a diferenciá-las.
- Use as ferramentas de [análise de contraste](https://www.paciellogroup.com/resources/contrastanalyser/) para ajudar a selecionar as melhores cores e telas de fundo para o texto com taxas de contraste suficientes. Certifique-se de que o contraste de cor do texto seja forte e atenda aos padrões de taxa de contraste de 4.5:1 (3:1 para texto grande).
    
    **Exemplo:** este exemplo mostra dois gráficos de linha. O outro gráfico usa cores mais adequada, além de formas, para diferenciar as marcas
    
    <table><colgroup><col><col></colgroup><tbody><tr><th style="text-align: left;">Não é facilmente acessível - Uso somente de cor para diferenciar marcas</th><th style="text-align: left;">Mais acessível - Uso de cor e forma para diferenciar marcas</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/accessibility_badcolor.png" alt="gráfico de linhas que mostra apenas cores para diferenciar marcas"></td><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/accessibility_colorshape.png" alt="gráfico de linhas que usa cores e formas para diferenciar marcas"></td></tr><tr><td><ul><li><p>A exibição usa somente cor para diferenciar as linhas.</p></li><li><p>As marcas na exibição não estão usando uma paleta de cores totalmente acessível a usuários com deficiências visuais.</p></li></ul></td><td><ul><li><p>Este exemplo mostra a mesma exibição, mas usa cor e forma para identificar as marcas.</p></li><li><p>Uma legenda de cor e uma legenda de forma com títulos claros identificam o que as cores e as formas representam na exibição.</p></li></ul></td></tr></tbody></table>

Para obter informações e exemplos sobre como criar uma exibição que usa cores para ajudar a diferenciar as marcas, consulte [Criar exibições para acessibilidade](https://help.tableau.com/current/public/desktop/pt-br/accessibility_create_view.htm#ColorContrast) em [Criar exibições para acessibilidade](https://help.tableau.com/current/public/desktop/pt-br/accessibility_create_view.htm).

## Publicar a exibição

**Princípio das WCAG 2.1 AA:** perceptível, funcional, compreensível

Para disponibilizar as exibições para os usuários, publique a exibição no Tableau Server ou no Tableau Cloud. Em seguida, no menu da barra de ferramentas, clique em Compartilhar. Os usuários podem interagir com os botões da exibição e da barra de ferramentas usando um leitor de tela ou um teclado. Para obter mais informações, consulte [Acessibilidade do teclado para o Tableau na Web](https://help.tableau.com/current/public/desktop/pt-br/access_keyboard_navigation.htm).

Para obter informações sobre como publicar e inserir pastas de trabalho, localizar o código inserido e desativar a barra de ferramentas, consulte [Criar exibições para acessibilidade](https://help.tableau.com/current/public/desktop/pt-br/accessibility_create_view.htm#Publish) em [Criar exibições para acessibilidade](https://help.tableau.com/current/public/desktop/pt-br/accessibility_create_view.htm).