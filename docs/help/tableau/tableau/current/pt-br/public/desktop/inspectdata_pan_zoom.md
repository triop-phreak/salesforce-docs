---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7c447919814e4fc1710bc2ad1955aff6bfe55786b26cc7f970d98d408af205a8
title: Exibições ampliada e panorâmica e Selecionar marcas
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/inspectdata_pan_zoom.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/inspectdata_pan_zoom.htm
source_site: help.tableau.com
content_type: documentation
content_hash: da47db7e46f73536dc4ccff7feddec7e21be374b6283bd50a2556e6a22a49dac
description: Zoom, pan, and select marks in a view using the view toolbar.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Exibições ampliada e panorâmica e Selecionar marcas

No canto superior esquerdo de uma exibição, a barra de ferramentas de exibição permite ampliar e reduzir, fazer uma panorâmica da exibição e selecionar marcas de dados.

![A barra de ferramentas da exibição.](/tableau/current/pt-br/public/desktop/pt-br/Img/viewtools_main.png)

## Mostrar ou ocultar a barra de ferramentas da exibição

**Dica:** se não vir a barra de ferramentas da exibição no Tableau Cloud ou no Tableau Server, peça ao proprietário do conteúdo para mostrá-la usando estas instruções. Ou [use atalhos de teclado](https://help.tableau.com/current/public/desktop/pt-br/shortcut.htm#Shortcuts_marks) para ampliar, fazer uma panorâmica e selecionar marcas.

Ao passar o cursor do mouse sobre uma exibição de mapa, a barra de ferramentas de exibição aparece por padrão, mas você pode alterar esse comportamento. Para obter mais informações, consulte [Personalizar como as pessoas interagem com o mapa](https://help.tableau.com/current/public/desktop/pt-br/maps_customize_interaction.htm). Além disso, é possível mostrar a barra de ferramentas em outros tipos de exibições, como gráficos de dispersão ou de caixa.

1. Se estiver trabalhando com um painel de controle, selecione a zona na qual você gostaria de mostrar ou ocultar a barra de ferramentas.
2. No menu superior, selecione Planilha > Mostrar barra de ferramentas da exibição. Em seguida, selecione uma das seguintes opções:
    
    - Automático mostra a barra de ferramentas quando ao passar o cursor do mouse sobre uma visualização de mapa.
    - Mostrar ao focalizar mostra a barra de ferramentas quando ao passar o cursor mouse sobre qualquer tipo de exibição.
    - Ocultar não mostra a barra de ferramentas na exibição selecionada. (Para melhorar a usabilidade em dispositivos móveis, passe o cursor do mouse e a barra de ferramentas aparecerá quando os usuários interagirem com exibições roláveis ou várias seleções.)

**Dica:** no Tableau Desktop, alterne rapidamente a barra de ferramentas ativando ou desativando. Clique com o botão direito do mouse em qualquer lugar de uma exibição e selecione Mostrar barra de ferramentas ou Ocultar a barra de ferramentas da exibição.

## Ampliar e fazer panorâmica

A barra de ferramentas da exibição fornece controles de ampliação e uma ferramenta de panorâmica que permite ver diferentes áreas de uma exibição ampliada.

### Ampliar e reduzir

Na barra de ferramentas da exibição, clique no botão Ampliar ![O botão de ampliar.](/tableau/current/pt-br/public/desktop/pt-br/Img/viewtools_zoomin.png) para ampliar e no botão Reduzir ![O botão de reduzir.](/tableau/current/pt-br/public/desktop/pt-br/Img/viewtools_zoomout.png) para reduzir a imagem.

Se a barra de ferramentas de exibição estiver oculta, clique duas vezes na exibição para ampliar; para reduzir, mantenha pressionada a tecla Shift e clique duas vezes na exibição.

### Ampliar/reduzir em uma área específica

Para ampliar uma área específica da exibição, clique no botão de ferramentas ![Botão da ferramenta de área de zoom.](/tableau/current/pt-br/public/desktop/pt-br/Img/viewtools_zoomarea.png) Ampliar/reduzir área na barra de ferramentas da exibição e arraste para a exibição.

Se a barra de ferramentas da exibição estiver oculta, mantenha pressionada a tecla Ctrl + Shift (Wind0ws) ou Command + Shift (Mac) para usar a ferramenta Ampliar/reduzir área.

### Redefinir a exibição

Após ampliar ou reduzir, os eixos na exibição são fixados em um intervalo específico. Para redefinir rapidamente os eixos, de modo que ampliem/reduzam automaticamente a exibição para todos os seus dados, faça o seguinte:

- No Tableau Desktop, clique no botão Redefinir ![O botão de reinicialização.](/tableau/current/pt-br/public/desktop/pt-br/Img/viewtools_reset.png) na barra de ferramentas da exibição.
- No Tableau Server ou Tableau Cloud, clique no botão inicial de Ampliar/reduzir a página inicial ![O botão Ampliar/reduzir a página inicial.](/tableau/current/pt-br/public/desktop/pt-br/Img/viewtools_reset_web.png) na barra de ferramentas da exibição.

### Fazer panorâmica de uma exibição

Para fazer uma panorâmica, siga um dos seguintes procedimentos:

- Mantenha a tecla Shift pressionada e arraste pela exibição.
- Na barra de ferramentas da exibição, passe o cursor do mouse sobre a seta, selecione a ferramenta Fazer uma panorâmica ![O botão da ferramenta para fazer uma panorâmica.](/tableau/current/pt-br/public/desktop/pt-br/Img/viewtools_pan2.png) e, em seguida, arraste pela exibição.

## Selecionar marcas

Selecione marcas para ver informações sobre elas nas dicas de ferramentas que aparecem. Você também pode visualizar rapidamente dados subjacentes ou filtrar marcas selecionadas a partir de uma exibição. Para obter mais informações, consulte [Dicas de ferramenta](https://help.tableau.com/current/public/desktop/pt-br/view_parts.htm#Tooltips).

Ao selecionar uma marcas na exibição, todas as outras marcas são esmaecidas para chamar a atenção para a seleção. A seleção é salva com a pasta de trabalho.

![Marcas selecionadas em uma exibição com outras marcas na visualização esmaecidas.](/tableau/current/pt-br/public/desktop/pt-br/Img/highlightaction3.png)

### Selecionar marcas individuais ou múltiplas

Para selecionar uma marca individual, clique nela. Para adicionar mais marcas individuais a uma seleção, mantenha pressionada a tecla Ctrl (Windows) ou a tecla Command (macOS).

Para selecionar várias marcas ao mesmo tempo, arraste pela exibição usando as ferramentas Retangular, Radial e Laço na barra de ferramentas de exibição.

### Fazer seleções retangulares

A ferramenta Retangular seleciona marcas dentro de uma forma retangular. Para usar a ferramenta Retangular, passe o cursor do mouse sobre a seta na barra de ferramentas da exibição, clique no botão da ferramenta Retangular ![O botão da ferramenta Seleção Retangular.](/tableau/current/pt-br/public/desktop/pt-br/Img/viewtools_rectanglebutton.png) e, em seguida, arraste pela exibição.

**Observação:** a ferramenta Retangular é a ferramenta padrão na maioria das exibições e pode não aparecer na barra de ferramentas da exibição. Nesse caso, basta arrastar ao longo da exibição para usar a ferramenta Retangular.

![A barra da ferramentas de exibição destacando o botão da ferramenta Seleção Retangular.](/tableau/current/pt-br/public/desktop/pt-br/Img/viewtools_rectangle.png)

### Fazer seleções radiais

A ferramenta Radial seleciona marcas em uma área circular. Para usar a ferramenta Radial, passe o cursor do mouse sobre a seta na barra de ferramentas da exibição, clique no botão da ferramenta Radial ![O botão da ferramenta radial.](/tableau/current/pt-br/public/desktop/pt-br/Img/viewtools_radialbutton.png) e, em seguida, arraste pela exibição.

![A barra de ferramentas de exibição destacando o botão da ferramenta radial.](/tableau/current/pt-br/public/desktop/pt-br/Img/viewtools_radial.png)

Você também pode medir a distância em uma visualização de mapa com a ferramenta Radial. Para obter mais informações, consulte [Medir distâncias entre pontos de dados e locais em um mapa](https://help.tableau.com/current/public/desktop/pt-br/maps_measure_distance.htm).

### Fazer seleções de laço

Com a ferramenta Laço, você pode selecionar várias marcas desenhando uma forma à mão livre em volta delas. Esta ferramenta é útil quando você deseja incluir apenas determinadas marcas e excluir outras ao seu redor.

Para usar a ferramenta Laço, passe o mouse sobre a seta na barra de ferramentas da exibição e clique no botão da ferramenta laço ![A barra de ferramentas de exibição destacando o botão da ferramenta Lasso.](/tableau/current/pt-br/public/desktop/pt-br/Img/viewtools_lassobutton.png) e, em seguida, desenhe uma forma à mão livre em torno das marcas que você deseja selecionar.

![O botão da ferramenta Lasso.](/tableau/current/pt-br/public/desktop/pt-br/Img/viewtools_lasso.png)