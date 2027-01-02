---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bd7530dce4f607e4ba1563936084335e27fbd0ee8b1ef71669ffa144379151d0
title: Destaque de legenda
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/actions_highlight_colorlegend.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/actions_highlight_colorlegend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3e047be2a2a037ee338f715b0c4c415c065bb13e5e58e32bc4f2d91a795537e2
description: Turn on legend highlighting to emphasize marks tied to a color legend item and dim the rest.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Destaque de legenda

Você pode usar o destaque de legenda para concentrar a atenção dos usuários em marcas específicas de uma exibição. Quando o destaque de legenda está ativado, as marcas associadas ao item de legenda são destacados e as outras marcas são esmaecidas.

É possível ativar o destaque uni ![Um ícone de marca-texto.](/tableau/current/pt-br/public/desktop/pt-br/Img/oneway_highlight_icon.png) ou bidirecional ![Ícone de destaque bidirecional, uma caneta com uma linha desenhada abaixo dela.](/tableau/current/pt-br/public/desktop/pt-br/Img/twoway_highlight_icon.png) para destacar as marcas na exibição. O ícone na parte superior da legenda indica o modo que está sendo usado.

- O destaque unidirecional permite que você destaque marcas usando os valores na legenda.
- O destaque bidirecional permite que você destaque marcas usando a legenda ou a exibição. Esse é o padrão. Quando você destaca marcas na exibição, o membro correspondente na legenda também é destacado.

Também é possível desativar o destaque na pasta de trabalho ou na planilha pela barra de ferramentas. Essa ação oculta o ícone de destaque na legenda. Para obter mais informações sobre o uso da opção de destaque da barra de ferramentas, consulte [Botão Destacar da barra de ferramentas](https://help.tableau.com/current/public/desktop/pt-br/actions_highlight_toolbar.htm).

Neste exemplo, as exibições a seguir mostram a relação entre a quantidade de pedidos e o lucro de vários produtos. A exibição à esquerda usa a funcionalidade padrão da legenda da cor, enquanto todas as marcas são coloridas com base no respectivo modo de envio. A exibição à direita usa o destaque de legenda para chamar atenção para produtos que foram entregues por Segunda Classe.

<table><tbody><tr><td style="text-align: left;"><b>Legenda da cor normal</b></td><td style="text-align: left;">&nbsp;</td><td style="text-align: left;"><b>Destaque de legenda da cor habilitado</b></td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/legend_highlight3.png" alt="Legenda de cores padrão em uma visualização com todas as marcas coloridas com base no modo de envio."></td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/legend_highlight4.png" alt="Destaque de legenda colorida habilitado em uma legenda em uma visualização que chama a atenção para produtos entregues por meio de remessa de segunda classe."></td></tr></tbody></table>

Você pode facilmente alternar entre o modo normal e o modo de destaque de legenda usando o menu do cartão da legenda da cor. Nas legendas da cor, se gostar do modo de destaque de uma exibição, é possível atribuir cores de destaque à paleta de cores. As cores antigas são substituídas pelas cores de destaque.

## Ativar destaque de legenda

1. Clique no botão Destacar ![Um ícone de marca-texto.](/tableau/current/pt-br/public/desktop/pt-br/Img/symbol_highlight.png) na parte superior da legenda.
    
    Se você estiver usando o Tableau Desktop, também poderá ativar o destaque de legenda ao selecionar Destacar itens selecionados no menu do cartão da legenda.
    
    Este exemplo mostra o destaque usando a legenda da cor. O destaque da legenda da cor fica ativado por padrão.
    
    ![Ícone de marca-texto em uma legenda de cores.](/tableau/current/pt-br/public/desktop/pt-br/Img/highlight8.png)
2. Selecione um item na legenda da cor.
    
    Uma vez ativado o destaque de legenda, você poderá focar rapidamente em dados específicos na exibição selecionando diferentes itens na legenda da cor. Quando o destaque de legenda é ativado, uma ação de destaque é criada e pode ser modificada na caixa de diálogo Ações.

## Desativar destaque de legenda

Clique no botão Destacar ![Um ícone de marca-texto.](/tableau/current/pt-br/public/desktop/pt-br/Img/symbol_highlight.png) na parte superior da legenda. Isso altera o destaque para unidirecional e você pode usar a legenda para destacar as marcas correspondentes na exibição.

### Destaque de legenda no Tableau Desktop

Se você estiver usando o Tableau Desktop, também poderá desativar o destaque de legenda ao selecionar Destacar itens selecionados no menu do cartão da legenda. Quando o destaque de legenda é desativado, a ação é removida da caixa de diálogo Ações.

Se você gosta do modo de destaque de uma exibição e deseja manter um membro específico em destaque, mesmo quando desativar o modo de destaque de legenda, pode atribuir as cores de destaque à paleta de cores existente. A legenda da cor original é descartada, e as cores de destaque se tornam a nova paleta de cores da legenda.

Para atribuir as cores de destaque à paleta de cores, selecione Atribuir cores de destaque à paleta no menu de cartão da legenda da cor.

![Menu de contexto com opção para atribuir cores de destaque à paleta.](/tableau/current/pt-br/public/desktop/pt-br/Img/highlight6.png)