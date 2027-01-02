---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: af1493a4d7588e9cc1d9e71a590b4e211fdb9a2ba53213f96f45e4f8a993e14e
title: Legend Highlighting
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/actions_highlight_colorlegend.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/actions_highlight_colorlegend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6df203fde8e4efe36fb6fdf2344ea6d2d8164456584d07923e5843dba9052862
description: Turn on legend highlighting to emphasize marks tied to a color legend item and dim the rest.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Legend Highlighting

You can use legend highlighting to focus your users' attention on specific marks in a view. When legend highlighting is on, marks associated with the legend item are highlighted and the other marks are dimmed.

You can enable either one-way ![A highlighter icon.](/tableau/current/en-gb/public/desktop/en-gb/Img/oneway_highlight_icon.png) or two-way ![Two-way highlight icon, a pen with a line drawn under it.](/tableau/current/en-gb/public/desktop/en-gb/Img/twoway_highlight_icon.png) highlighting to highlight marks in the view. The icon at the top of the legend indicates which mode you're using.

- One-way highlighting enables you to highlight marks using the values in the legend.
- Two-way highlighting enables you to highlight marks using either the legend or the view. This is the default. When you highlight marks in the view, the matching member in the legend is also highlighted.

You can also turn off highlighting for the workbook or the sheet from the toolbar. This action hides the highlight icon on the legend. For more information about using the toolbar highlighting option, see [Highlight Toolbar Button](https://help.tableau.com/current/public/desktop/en-gb/actions_highlight_toolbar.htm).

In this example, the views below show the relationship between order quantity and profit for several products. The view on the left uses the standard functionality for the colour legend, where all marks are coloured based on their delivery mode. The view on the right uses legend highlighting to call out the products that were delivered via Second Class delivery.

<table><tbody><tr><td style="text-align: left;"><b>Normal Colour Legend</b></td><td style="text-align: left;">&nbsp;</td><td style="text-align: left;"><b>Colour Legend Highlighting Enabled</b></td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/public/desktop/en-gb/Img/legend_highlight3.png" alt="Standard colour legend in a viz with all marks coloured based on their shipping mode."></td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/public/desktop/en-gb/Img/legend_highlight4.png" alt="Colour legend highlighting enabled on a legend in a viz that draws attention to products delivered via second-class shipping."></td></tr></tbody></table>

You can easily switch between legend highlighting and normal modes using the legend card menu. For colour legends, if you like how a view is highlighted, you can assign the highlight colours to the colour palette. The old colours are replaced with the highlight colours.

## Turn on legend highlighting

1. Click the Highlight button ![A highlighter icon.](/tableau/current/en-gb/public/desktop/en-gb/Img/symbol_highlight.png) at the top of the legend.
    
    If you're using Tableau Desktop you can also turn on legend highlighting by selecting Highlight Selected Items on the legend card menu.
    
    This example shows highlighting using the colour legend. Colour legend highlighting is turned on by default.
    
    ![Highlighter icon on a colour legend.](/tableau/current/en-gb/public/desktop/en-gb/Img/highlight8.png)
2. Select an item in the colour legend.
    
    After legend highlighting is turned on, you can quickly focus on specific data in the view by selecting different items in the colour legend. When you turn on legend highlighting, a highlight action is created that you can modify in the Actions dialog box.

## Turn off legend highlighting

Click the Highlight button ![A highlighter icon.](/tableau/current/en-gb/public/desktop/en-gb/Img/symbol_highlight.png) at the top of the legend. This changes highlighting to one-way and you can use the legend to highlight matching marks in the view.

### Legend highlighting in Tableau Desktop

If you're using Tableau Desktop you can also turn off legend highlighting by selecting Highlight Selected Items on the legend card menu. When you turn legend highlighting off the action is removed from the Actions dialog box.

If you like how the view is highlighted and want to keep a specific member highlighted even when you turn off legend highlight mode, you can assign the highlight colours to the existing colour palette. The original colour legend is discarded and the highlight colours become the new colour palette for the legend.

To assign the highlight colours to the colour palette, select Assign Highlight Colours to Palette on the colour legend card menu.

![Context menu with option to assign highlight colours to palette.](/tableau/current/en-gb/public/desktop/en-gb/Img/highlight6.png)