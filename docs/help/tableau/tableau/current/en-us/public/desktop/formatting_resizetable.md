---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3eac47e9445f923a85ab1d7b2b0b73f0fa4fdd3eb13acb1d2c7eccbedd8f2aae
title: Resize Tables and Cells
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/formatting_resizetable.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/formatting_resizetable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1e4bd12e7bd5bf21c498e8968d9661c300296c7d519076fbe0ba200f81fd0603
description: Resize tables, rows, columns, and cells to control how a view displays.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Resize Tables and Cells

You can change the size of the rows, columns, and cells that compose a table. The best way to resize your table depends on the view type and the table components you want to resize.

## Use commands to resize rows and columns

1. From a worksheet in Tableau Desktop, Select Format \> Cell Size.  
    From a worksheet in Tableau Cloud or Tableau Server, expand the Fit menu and select Cell Size.  
    ![Menu for web fit options.](https://help.tableau.com/current/public/desktop/en-us/Resources/Images/Formatting_web_fit_menu.png "Expanded fit menu with option for cell size.")
2. Choose the Taller, Shorter, Wider, or Narrower command. To quickly apply these commands, see [Shortcuts for resizing rows and columns (Tableau Desktop)](https://help.tableau.com/current/public/desktop/en-us/shortcut.htm#Shortcuts_rows_columns).

For example, in the view below, we used the Wider and Taller commands to make the view more readable.

![A table displaying sales data segmented by region and quarter.](/tableau/current/en-us/public/desktop/en-us/Img/cellsize1.png)

**Note:** For a given field, all members will have the same width and the same height. You can't resize individual field members.

## Manually resize rows and columns

To manually resize the widths or heights of row and column headers or axes:

1. Place your cursor over the vertical or horizontal border of a header or axis.
2. When you see the resize cursor ![Horizontal drag icon.](/tableau/current/en-us/public/desktop/en-us/Img/symbol_horizdrag.png) , click and drag the border left and right or up and down.

![A graphic depicting how to manually resize a column by dragging
the border to the right or left.](/tableau/current/en-us/public/desktop/en-us/Img/format_manual1.png)

**Note**: In web editing, tables with too much data don't show the resize cursor. To get around this and adjust the column size: filter the data (such as right clicking and keeping only a single value), resize the column as desired, then remove the filter.

## Resize an entire table

You can increase or decrease the size of the entire table by selecting Bigger or Smaller on the Cell Size menu. For example, to increase the width of the columns and the height of the rows for the view shown below, you can select Cell Size > Bigger. This option increases both the width and height of the panes in a visually appropriate way. Notice that the size of the row headers increases horizontally when you resize the table.

## Resize cells

Any table you can create in Tableau has the cell as its basic component. For a text table, the cell is what you would expect. It is the intersection of a row and a column, and is where the text is displayed.

However, depending on the view you construct, identifying the cell is not always possible or useful, such as in the case of a scatter plot.

Manipulating cells to enhance your data view is useful when dimensions are the inner fields on both the Rows and Columns shelves. In this case, there are two shortcuts you can select on the Format > Cell Size menu:

- Square Cell – Adjusts the view so the cell has a 1:1 aspect ratio. This results in a square cell, which is useful for heatmaps.
- Text Cell – Adjusts the view so the cell has a 3:1 aspect ratio. This is useful for text tables.

For example, you can see the text table below with Square Cell and Text Cell applied. Text Cell enforces a cell aspect ratio of 3:1 and results in a compact table that is easy to read.

<table style="width: 100%;">
                    <colgroup><col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td><b>Square Cell</b>
                            </td>
                            <td><b>Text Cell</b>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/cellsize4.png" alt="A table displaying sales by segment and year of order.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/cellsize6.png" alt="A table that displays sales data across various segments and years.">
                            </td>
                        </tr>
                    </tbody>
                </table>

The heatmap shown below is modified by selecting Square Cell on the Format \> Cell Size menu. This enforces a cell aspect ratio of 1:1 and results in a compact table that is easy to analyze. You can also use the Size slider on the Marks card to adjust the size of each mark.

![A heatmap that displays sales across segments and quarters from 2012 to 2015.](/tableau/current/en-us/public/desktop/en-us/Img/cellsize5.png)

After changing the cell size, you can use Ctrl+B and Ctrl+Shift+B to decrease or increase the table size while maintaining the cell aspect ratio. On a Mac, the keystrokes are Command-B and Shift-Command-B.