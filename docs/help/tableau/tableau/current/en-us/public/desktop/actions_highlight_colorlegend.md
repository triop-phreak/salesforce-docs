---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8cdf437fbd1080e1ed599a0cebdff431cd211b38324082103142d426f970c5d4
title: Legend Highlighting
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/actions_highlight_colorlegend.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/actions_highlight_colorlegend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 93e14089e451e7a52acfe17e1fc48a0d773ad0872641abdd8bc9cd1633abecc1
description: Turn on legend highlighting to emphasize marks tied to a color legend item and dim the rest.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Legend Highlighting

You can use legend highlighting to focus your users' attention on specific marks in a view. When legend highlighting is on, marks associated with the legend item are highlighted and the other marks are dimmed.

You can enable either one-way ![A highlighter icon.](/tableau/current/en-us/public/desktop/en-us/Img/oneway_highlight_icon.png) or two-way ![Two-way highlight icon, a pen with a line drawn under it.](/tableau/current/en-us/public/desktop/en-us/Img/twoway_highlight_icon.png) highlighting to highlight marks in the view. The icon at the top of the legend indicates which mode you're using.

- One-way highlighting enables you to highlight marks using the values in the legend.
- Two-way highlighting enables you to highlight marks using either the legend or the view. This is the default. When you highlight marks in the view, the matching member in the legend is also highlighted.

You can also turn off highlighting for the workbook or the sheet from the toolbar. This action hides the highlight icon on the legend. For more information about using the toolbar highlighting option, see [Highlight Toolbar Button](https://help.tableau.com/current/public/desktop/en-us/actions_highlight_toolbar.htm).

In this example, the views below show the relationship between order quantity and profit for several products. The view on the left uses the standard functionality for the color legend, where all marks are colored based on their shipping mode. The view on the right uses legend highlighting to call out the products that were delivered via Second Class shipping.

<table>
                    <tbody>
                        <tr>
                            <td style="text-align: left;"><b>Normal Color Legend</b>
                            </td>
                            <td style="text-align: left;">&nbsp;</td>
                            <td style="text-align: left;"><b>Color Legend Highlighting Enabled</b>
                            </td>
                        </tr>
                        <tr>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/legend_highlight3.png" alt="Standard color legend in a viz with all marks colored based on their shipping mode.">
                            </td>
                            <td style="text-align: center;">&nbsp;</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/legend_highlight4.png" alt="Color legend highlighting enabled on a legend in a viz that draws attention to products delivered via second class shipping.">
                            </td>
                        </tr>
                    </tbody>
                </table>

You can easily switch between legend highlighting and normal modes using the legend card menu. For color legends, if you like how a view is highlighted, you can assign the highlight colors to the color palette. The old colors are replaced with the highlight colors.

## Turn on legend highlighting

1. Click the Highlight button ![A highlighter icon.](/tableau/current/en-us/public/desktop/en-us/Img/symbol_highlight.png) at the top of the legend.
    
    If you're using Tableau Desktop you can also turn on legend highlighting by selecting Highlight Selected Items on the legend card menu.
    
    This example shows highlighting using the color legend. Color legend highlighting is turned on by default.
    
    ![Highlighter icon on a color legend.](/tableau/current/en-us/public/desktop/en-us/Img/highlight8.png)
2. Select an item in the color legend.
    
    After legend highlighting is turned on, you can quickly focus on specific data in the view by selecting different items in the color legend. When you turn on legend highlighting, a highlight action is created that you can modify in the Actions dialog box.

## Turn off legend highlighting

Click the Highlight button ![A highlighter icon.](/tableau/current/en-us/public/desktop/en-us/Img/symbol_highlight.png) at the top of the legend. This changes highlighting to one-way and you can use the legend to highlight matching marks in the view.

### Legend highlighting in Tableau Desktop

If you're using Tableau Desktop you can also turn off legend highlighting by selecting Highlight Selected Items on the legend card menu. When you turn legend highlighting off the action is removed from the Actions dialog box.

If you like how the view is highlighted and want to keep a specific member highlighted even when you turn off legend highlight mode, you can assign the highlight colors to the existing color palette. The original color legend is discarded and the highlight colors become the new color palette for the legend.

To assign the highlight colors to the color palette, select Assign Highlight Colors to Palette on the color legend card menu.

![Context menu with option to assign highlight colors to palette.](/tableau/current/en-us/public/desktop/en-us/Img/highlight6.png)