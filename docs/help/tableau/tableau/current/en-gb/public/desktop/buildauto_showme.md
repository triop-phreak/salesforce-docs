---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d01a8d96e5398870687c9d62adce73618b45cac1050a11a55b42e2f637323245
title: Use Show Me to Start a View
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/buildauto_showme.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/buildauto_showme.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5cd84cf76f279d1efe8a2b37eb8d08da56a0d16fb028e8e8ec3ad4cc87d58c72
description: Use Show Me to automatically create a chart type from the fields you select in the Data pane.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Use Show Me to Start a View

Show Me creates a view based on the fields already used in the view and any fields you’ve selected in the Data pane. Open Show Me by clicking Show Me on the toolbar ![Show Me button on the toolbar.](/tableau/current/en-gb/public/desktop/en-gb/Img/environ_showmebutton.png).

## Start a view based on fields that you select

To use Show Me, select the fields you want to analyse in the Data pane, and then select the viz type you want to create in the Show Me pane. Tableau automatically evaluates the selected fields and gives you the option of several types of views that would be appropriate for those fields.

1. In the Data pane, select the fields that you want to analyse. Hold the Ctrl key (Command key on a Mac) to make multiple selections.
    
    ![A data pane with a list of dimensions and measures.](/tableau/current/en-gb/public/desktop/en-gb/Img/showme1_10.0.png)
2. Click Show Me on the toolbar and then select the type of view you want to create.
    
    ![The Show Me preview menu with a variety of chart types.](/tableau/current/en-gb/public/desktop/en-gb/Img/showme3.png)
    
    As you hover over each viz type, you'll see a description showing the minimum requirements for each viz type. In this example, we've selected stacked bars.
3. Tableau automatically creates a view of the data.
    
    ![Stacked bar charts illustrating sales and profit across regions from 2011 to 2014.](/tableau/current/en-gb/public/desktop/en-gb/Img/showme2.png)

## Start a view based on fields from your data source

Starting in version 25.2, Tableau can help build your viz using fields from your data source, even if you have little to no data on your worksheet. Just be sure that your data source is selected in the Data pane.

Select the viz type that you'd like to make and then select Choose for me.  
  
![](/tableau/current/en-gb/public/desktop/en-gb/Img/showme_chooseforme.png)

Tableau automatically creates a viz using the fields from your data source. You can drag fields onto the viz to further refine the view.

## Create a line chart with Show Me

In this example, you use Show Me to create a line chart that displays profit as a function of time.

1. In the Data pane, select **\[Order Date\]** and **Profit**. Hold down the Ctrl key (or the command key on a Mac) as you select the fields.
2. Click Show Me on the toolbar to display the Show Me card, if it isn't already displayed.
3. In the Show Me pane, see what type of view Tableau suggests with an orange outline.
    
    ![Show Me pane with a line chart type selected.](/tableau/current/en-gb/public/desktop/en-gb/Img/example6c.png)
    
    Because a date dimension and a measure are selected, Tableau suggests you build a line view. A line is often the optimal way to look at how measure values change over time.

The view below shows the resulting chart. Each point on the line represents the sum of profit for the corresponding year.

![A line chart depicting the rise in profits over time.](/tableau/current/en-gb/public/desktop/en-gb/Img/example6d_10.0.png)

You can more easily see the points by clicking the Show Mark Labels button on the toolbar.

![A line chart that depicts the growth of profit over time with data points labelled with profits in dollars.](/tableau/current/en-gb/public/desktop/en-gb/Img/example6e_10.0.png)

## Create a scatter plot with Show Me

In this example, you use Show Me to build a scatter plot to show sales versus profit for each product and customer.

1. In the Data pane, select the **Customer Name** and **Product Name** dimension fields and the **Profit** and **Sales** measure fields. To select multiple fields, hold down the Ctrl key (or the command key on a Mac) as you click fields.
2. Click Show Me on the toolbar.
3. Select the scatter plot chart type from Show Me.
    
    ![Show Me pane with a scatter plot chart type selected.](/tableau/current/en-gb/public/desktop/en-gb/Img/example7c.png)

Tableau creates a scatter plot using the fields you selected. You can drag fields onto the viz to further refine the view.

![A scatter plot that illustrates the correlation between profit and sales.](/tableau/current/en-gb/public/desktop/en-gb/Img/example7d_10.0.png)