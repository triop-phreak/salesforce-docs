---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 52f9a4e78f615385c7bbbb2a5cdbbdd14308735dec33451ec471452987c83079
title: Create Filled Maps with Pie Charts in Tableau
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/maps_howto_filledpiechart.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/maps_howto_filledpiechart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0415f3ecf1328bf9d321b9961568fa9f8b78375dbcd8f8a0f89155d1c99c30c1
description: Create filled maps with pie charts to show proportions by geographic location.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Create Filled Maps with Pie Charts in Tableau

The pie mark type can be useful to show simple proportions to a relative whole. For example, pie marks might be effective when you want to show the percentage of profit for a product by geographic location.

In this example, the pie mark type is used with the filled maps mark type to show the percentage of profit for office supplies, furniture and technology, relative to the total profits by state. It uses the Sample-Superstore data source that comes with Tableau Desktop.

## Build the map view using layers

1. In Tableau, open a new workbook and connect to the Sample-Superstore data source.
2. On the Data Source page, click Sheet 1 to go to a new worksheet.
3. In the Data pane, under the Orders table, open the Location folder and double-click State.
    
    Tableau creates a symbol map with a data point for each state in the Sample-Superstore data source.
4. On the Marks card, click the Mark type drop-down and select the **Map** mark type.
    
    ![dropdown menu in the Marks card expanded to show various chart type options, with map selected.](/tableau/current/en-gb/public/desktop/en-gb/Img/filled_pie1.png)
5. From the Data pane, drag **Profit** to **Colour** on the Marks card.
6. From the Data pane, under the Orders table, open the Location folder and drag State to the map. When the field is over the map, you’ll see an option to Add a Marks Layer. Drop State here to make a new layer.  
    ![The Add a Marks Layer box that appears when dragging a geographic field onto a canvas that already contains a map.](/tableau/current/en-gb/public/desktop/en-gb/Img/maps_marks_layer.png)  
    
    You now have a map with two layers: filled state polygons showing Profit and point locations in the middle of each state. We’ll turn these points into pie charts in the next steps.
7. If you’d like to organise and name your layers, click the drop-down arrow to the right of the layer name, select Rename and rename the layer to a name that reflects its content, for example, "Pie Chart".
8. On the Pie Chart layer, click the Mark type drop-down and select the Pie mark type.  
    ![The Marks card dropdown with the Pie Mark type selected.](/tableau/current/en-gb/public/desktop/en-gb/Img/maps_marks_pie_mark.png)
9. From the Orders table in the Data pane, drag Sales to Size on the Marks card on the Pie Chart layer.
    
    The sum of sales for each state is shown in a proportionally sized circle.
10. Under the Orders table in the Data pane, open the Product folder and drag Category to Colour on the Marks card.  
    Tip: If pie charts are too small, click Size on the Marks card and adjust the size.  
    The map updates to show the sum of profit and the sum of sales for each category and state.

![A map displaying sales by category across the United States.](/tableau/current/en-gb/public/desktop/en-gb/Img/filled_pie4.png)

## Build the map view using a dual axis

1. In Tableau, open a new workbook and connect to the Sample-Superstore data source.
2. On the Data Source page, click Sheet 1 to go to a new worksheet.
3. In the Data pane, under the Orders table, open the Location folder and double-click State.
    
    Tableau creates a symbol map with a data point for each state in the Sample-Superstore data source.
4. On the Marks card, click the Mark type drop-down and select the **Map** mark type.
    
    ![dropdown menu in the Marks card expanded to show various chart type options, with map selected.](/tableau/current/en-gb/public/desktop/en-gb/Img/filled_pie1.png)
5. From the Data pane, drag **Profit** to **Colour** on the Marks card.
6. From the Data pane, drag **Latitude (generated)** to the **Rows** shelf, and place it to the right of the other Latitude field.
    
    You now have two identical map views.
7. On the Rows shelf, right-click the second **Latitude** field and select **Dual Axis**.  
    ![A dropdown menu expanded from a field on the Rows shelf with the Dual Axis option selected.](/tableau/current/en-gb/public/desktop/en-gb/Img/filled_pie3.png)  
    
    The second map is now layered on top of the first map. There are now three drop-downs on the Marks card: one for each map view and one for both views (All). These are three separate marks cards that you can use to control the visual detail for each of the map views.
8. On the Marks card, click one of the Latitude (generated) tabs, and then click the Mark type drop-down and select the Pie mark type.
9. From the Orders table in the Data pane, drag **Sales** to **Size** on the Latitude (generated) Marks card you selected.
    
    The sum of sales for each state is shown in a proportionally sized circle.
10. Under the Orders table, open the Product folder and drag **Category** to **Colour** on the same Marks card.

Tip: If the pie charts are too small, click Size on the Marks card to adjust the size.

The map view now shows the sum of profit, as well as the sum of sales for each category, for each state.

![A map displaying sales by category across the United States.](/tableau/current/en-gb/public/desktop/en-gb/Img/filled_pie4.png)

## See also:

[Mapping Concepts in Tableau](https://help.tableau.com/current/public/desktop/en-gb/maps_build.htm)

[Get Started Mapping with Tableau](https://help.tableau.com/current/public/desktop/en-gb/buildexamples_maps.htm)