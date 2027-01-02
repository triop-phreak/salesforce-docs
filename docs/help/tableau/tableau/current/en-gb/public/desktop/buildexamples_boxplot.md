---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6af850cec2f34f5c268d0372def4a0485ec8c7962c89a2b8c50e7961fff32f02
title: Build a Box Plot
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/buildexamples_boxplot.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/buildexamples_boxplot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 78e7a8a237f6eed13340f238b305bb93d898bad847218ba175b60cd74adfa877
description: Build a box-and-whisker plot to show the distribution of values across quartiles.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Build a Box Plot

Use box plots, also known as box-and-whisker plots, to show the distribution of values along an axis.

Boxes indicate the middle 50 percent of the data (that is, the middle two quartiles of the data's distribution). You can configure lines, called _whiskers_, to display all points within 1.5 times the interquartile range (in other words, all points within 1.5 times the width of the adjoining box), or all points at the maximum extent of the data, as shown in the following image:

![A box plot that displays average weight by gender.](/tableau/current/en-gb/public/desktop/en-gb/Img/boxplot1.png)

The basic building blocks for a box and whisker plot are as follows:

- **Mark type**: Circle
- **Columns shelf**: Dimension
- **Rows shelf**: Measure
- **Detail**: Dimension
- **Reference Line**: Box Plot. For information on how to add a reference line, see [Reference Lines, Bands, Distributions and Boxes](https://help.tableau.com/current/public/desktop/en-gb/reference_lines.htm).

To create a box plot that shows discounts by region and customer segment, follow these steps:

1. Connect to the Sample - Superstore data source (if necessary, you can download it from the [Tableau Public sample data page](https://public.tableau.com/app/learn/sample-data)).
2. Drag the Segment dimension to Columns.
3. Drag the Discount measure to Rows. Tableau creates a vertical axis and builds a bar chart – the default chart type when there’s a dimension on the Columns shelf and a measure on the Rows shelf.
4. Click the Discount field on the Rows shelf and hover over Measure (Sum), then change the aggregation to **Average**.
5. Drag the Region dimension to Columns, and drop it to the right of Segment. Now you have a two-level hierarchy of dimensions from left to right in the view, with regions (listed along the bottom) nested within segments (listed across the top).
6. Click Show Me in the toolbar, then select the box-and-whisker plot chart type.
    
    ![Show Me grid of chart options with option for creating a box plot selected.](/tableau/current/en-gb/public/desktop/en-gb/Img/boxplot_1.png)
    
    Tableau shows the box plot:
    
    ![A box plot that illustrates the average discount by segment.](/tableau/current/en-gb/public/desktop/en-gb/Img/boxplot_2_10.0.png)

Notice that there are only a few marks in each box plot. Also, Tableau reassigned Region from the Columns shelf to the **Marks** card. When you changed the chart type to a box plot, Tableau determined what the individual marks in the plot should represent. It determined that the marks should represent regions. We'll change that.

1. Drag Region from the **Marks** card back to Columns, to the right of Segment.
    
    ![A box plot that displays the average discount by segment and region.](/tableau/current/en-gb/public/desktop/en-gb/Img/boxplot_3_10.0.png)
    
    The horizontal lines are flattened box plots, which is what happens when box plots are based on a single mark. Box plots are intended to show a distribution of data, and that can be difficult when data is aggregated, as in the current view.
2. To disaggregate data, select Analysis > Aggregate Measures. This turns aggregation on or off. Because data is aggregated by default in Tableau, the first time you select this command it disaggregates the data. For more information, see [How to Disaggregate Data](https://help.tableau.com/current/public/desktop/en-gb/calculations_aggregation.htm#DisAggData).
    
    Now, instead of a single mark for each column in the view, you see a range of marks, one for each row in your data source.
    
    ![A box plot showing discount by segment and region.](/tableau/current/en-gb/public/desktop/en-gb/Img/boxplot_4_10.0.png)
    
    The view now shows the information we want to see. The remaining steps make the view more readable and appealing.
3. Click the Swap ![Swap Axes button.](/tableau/current/en-gb/public/desktop/en-gb/Img/environ_swap.png) button to swap the axes. The box plots now flow from left-to-right:
    
    ![A box plot showing discount by segment and region.](/tableau/current/en-gb/public/desktop/en-gb/Img/boxplot_5_10.0.png)
4. Right-click (control-click on Mac) the bottom axis and select Edit Reference Line.
5. In Edit Reference Line, Band, or Box dialog box, in the Fill drop-down list, select an interesting colour scheme.
    
    ![The Edit Box Plot dialog box.](/tableau/current/en-gb/public/desktop/en-gb/Img/boxplot_6_10.0.png)
    
    For more on these options, see [Add a Box Plot](https://help.tableau.com/current/public/desktop/en-gb/reference_lines.htm#Add_a_Box_Plot) in the **Reference Lines, Bands, Distributions and Boxes** article.

Now your view is complete:

![A horizontal box plot displays discounts by segment and region.](/tableau/current/en-gb/public/desktop/en-gb/Img/boxplot_7_10.0.png)

For more information about box plots, see [Reference Lines, Bands, Distributions and Boxes](https://help.tableau.com/current/public/desktop/en-gb/reference_lines.htm).