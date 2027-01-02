---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9891ec3519ce3959925cf70da5a25b8ff36f406424926726f5f4763631c900d5
title: Build a Packed Bubble Chart
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/buildexamples_bubbles.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/buildexamples_bubbles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 193112eca9ad9f944969986858c8feffd448f88135f0a02c0d40106b583962a1
description: Build a packed bubble chart to show dimensions as circles sized and colored by measures.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Build a Packed Bubble Chart

Use packed bubble charts to display data in a cluster of circles. Dimensions define the individual bubbles, and measures define the size and color of the individual circles.

The basic building blocks for a packed bubble chart are as follows:

- **Mark type**: Circle
- **Detail**: Dimension
- **Size**: Measure
- **Color**: Dimension or Measure
- **Label (optional)**: Dimension or Measure

To create a basic packed bubble chart that shows sales and profit information for different product categories, follow these steps:

1. Connect to the Sample - Superstore data source (if necessary, you can download it from the [Tableau Public Sample Data page](https://public.tableau.com/app/learn/sample-data)).
2. Drag the Category dimension to Columns. A horizontal axis shows product categories.
3. Drag the Sales measure to Rows. The measure is aggregated as a sum and a vertical axis appears. Tableau builds a bar chart—the default chart type when there's a dimension on the Columns shelf and a measure on the Rows shelf.
4. Click Show Me on the toolbar, then select the packed bubbles chart type.
    
    ![Show Me pane with several viz type options. Packed bubbles is selected and text reads "For packed bubbles try 1 or more dimensions, 1 or 2 measures."](/tableau/current/en-us/public/desktop/en-us/Img/bubbles_1.png)
    
    Tableau builds this packed bubble chart:
    
    ![Bubble chart with three separate circles labeled with the following categories: Furniture, Office Supplies, and Technology.](/tableau/current/en-us/public/desktop/en-us/Img/bubbles_2_10.0.png)
5. Drag Region to Detail on the Marks card to include more bubbles in the view.
    
    ![Bubble chart with four separate circles for each of the following categories: Furniture, Office Supplies, and Technology.](/tableau/current/en-us/public/desktop/en-us/Img/bubbles_3_10.0.png)

Next we'll add another layer of information to the view.

1. Drag Profit to Color on the Marks card:
    
    ![Bubble chart with separate circles sorted into East, Central, South, and West regions for each of the following categories: Furniture, Office Supplies, and Technology. Bubble colors vary to reflect the Sum (Profit) measure.](/tableau/current/en-us/public/desktop/en-us/Img/bubbles_4_10.0.png)
2. Drag Region to **Label** on the Marks card to clarify what each bubble represents.
    
    ![Bubble chart with four separate circles for each of the following categories: Furniture, Office Supplies, and Technology. Bubble colors vart to reflect the Sum (Profit) measure.](/tableau/current/en-us/public/desktop/en-us/Img/bubbles_5_10.0.png)
    
    The size of the bubbles shows the sales for different combinations of region and category. The color of the bubbles shows the profit (the darker the blue, the greater the profit).
    
    For information about formatting mark labels, see [Show, Hide, and Format Mark Labels](https://help.tableau.com/current/public/desktop/en-us/annotations_marklabels_showhideworksheet.htm).

To develop this view further, you might edit the colors for Profit to show negative profit in a different color. Alternatively, create a calculated field to shows profit divided by sales (that is, profit margin) and then drop that on Color instead of absolute profit. For more information, see [Color Palettes and Effects](https://help.tableau.com/current/public/desktop/en-us/viewparts_marks_markproperties_color.htm).