---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e11e8ca186237d25061a5564bcd8d0a723720b3db82117ccfcaf12c534e41699
title: Build a Highlight Table or Heat Map
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/buildexamples_highlight.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/buildexamples_highlight.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e6001624d49ad2d14d71f4367deb4d87e1724917ff003b18b281f723d0a768d3
description: Build a highlight table or heat map to compare categorical data using color and cell size.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Build a Highlight Table or Heat Map

Use highlight tables to compare categorical data using color.

In Tableau, you create a highlight table by placing one or more dimensions on the Columns shelf and one or more dimensions on the Rows shelf. You then select Square as the mark type and place a measure of interest on the Color shelf.

You can enhance this basic highlight table by setting the size and shape of the table cells to create a heat map.

To create a highlight table to explore how profit varies across regions, product sub-categories, and customer segments, follow these steps:

1. Connect to the Sample - Superstore data source (if necessary, you can download it from the [Tableau Public sample data page](https://public.tableau.com/app/learn/sample-data)).
2. Drag the Segment dimension to Columns.
    
    Tableau creates headers with labels derived from the dimension member names.
3. Drag the Region and Sub-Category dimensions to Rows, dropping Sub-Category to the right of Region.
    
    Now you have a nested table of categorical data (that is, the Sub-Category dimension is nested within the Region dimension).
4. Drag the Profit measure to Color on the Marks card.
    
    Tableau aggregates the measure as a sum. The color legend reflects the continuous data range.
    
    ![A heatmap that displays profit across segments, regions, and sub-categories.](/tableau/current/en-us/public/desktop/en-us/Img/heat_6.png)
    
    In this view, you can see data for only the Central region. Scroll down to see data for other regions.
    
    In the Central region, copiers are shown to be the most profitable sub-category (dark blue), and binders and appliances the least profitable (dark orange).
5. Click Color on the Marks card to display configuration options. In the Border drop-down list, select a medium gray color for cell borders. Now it's easier to see the individual cells in the view:
    
    ![Updated heatmap with medium gray color for its cell borders.](/tableau/current/en-us/public/desktop/en-us/Img/heat_8.png)
6. The default color palette is Orange-Blue Diverging. A Red-Black Diverging palette might be more appropriate for profit. To change the color palette and to make the colors more distinct, do the following:
    
    - Hover over the SUM(Profit) color legend, then click the drop-down arrow that appears and select Edit Colors.
    - In the Edit Colors dialog box, in the Palette field, select Red-Black Diverging from the drop-down list.
    - Select the Use Full Color Range check box and click Apply and then click OK.
        
        ![A color palette window with a red-black diverging color scale. The color scale ranges from negative $5,300 to $12,790. The option for Use Full Color Range is selected.](/tableau/current/en-us/public/desktop/en-us/Img/heat_10.png)
        
        When you select this option, Tableau assigns the starting number a full intensity and the ending number a full intensity. If the range is from -10 to 100, the color representing negative numbers changes in shade much more quickly than the color representing positive numbers.
        
        When you do not select Use Full Color Range, Tableau assigns the color intensity as if the range was from -100 to 100, so that the change in shade is the same on both sides of zero. The effect is to make the color contrasts in your view much more distinct.
        
        For more information about color options, see [Color Palettes and Effects](https://help.tableau.com/current/public/desktop/en-us/viewparts_marks_markproperties_color.htm).
    
    ![Updated view with Red-Black Diverging color palette.](/tableau/current/en-us/public/desktop/en-us/Img/heat_11.png)

## Modify the size to create a heat map

1. Drag the Sales measure to Size on the Marks card to control the size of the boxes by the Sales measure. You can compare absolute sales numbers (by size of the boxes) and profit (by color).
    
    Initially, the marks look like this:
    
    ![A view that displays initial box sizes.](/tableau/current/en-us/public/desktop/en-us/Img/heat_12.png)
2. To enlarge the marks, click **Size** on the Marks card to display a size slider:
    
    ![A menu with options for color, size, label, detail, and a slider. There are two buttons labeled "SUM(Profit)" and "SUM(Sales)".](/tableau/current/en-us/public/desktop/en-us/Img/heat_13.png)
3. Drag the slider to the right until the boxes in the view are the optimal size. Now your view is complete:
    
    ![A view with resized boxes.](/tableau/current/en-us/public/desktop/en-us/Img/heat_14.png)