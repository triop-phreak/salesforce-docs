---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 41b0e92bbd7a18ae2809dd90e9ae12486dbec857712900fcb345a7a5860762af
title: Choosing the Right Calculation Type
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/calculations_calculatedfields_understand_which.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/calculations_calculatedfields_understand_which.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 759e51fdaf16d4d73e7af37959238570f02ce6ea90e5b71d0d10dcf33ed9e56e
description: Choose the right calculation type for your analysis among basic, LOD, and table calculations.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Choosing the Right Calculation Type

The type of calculation you choose depends on the needs of your analysis, the question you want to answer, and the layout of your visualisation.

## Which calculation is right for your analysis?

Choosing the type of calculation to use for your analysis is not always easy. When trying to decide, consider the following questions and examples.

**Note**: This content was originally published on the Tableau Blog. See [A Handy Guide to Choosing the Right Calculation for Your Question](https://www.tableau.com/en-gb/about/blog/2016/4/guide-choosing-right-calculation-your-question-53667) to read it.

  

### Basic expression or table calculation?

**Question 1**:

Do you already have all the data values you need on the visualisation?

- If the answer is **yes**: You can use a table calculation.
- If the answer is **no**: Use a basic calculation.

![A flowchart to help you decide whether to use a table calculation or a basic expression based on whether all the data values are present in the visualisation. If you already have all the data values you need on the visualisation, use a basic expression. If you don't, use a table calculation.](/tableau/current/en-gb/public/desktop/en-gb/Img/CalcsBasics_flowchart1.png)

##### **Example**:

Consider the following two visualisations. The visualisation on the left is a bar chart that shows the total sales per country/region. The visualisation on the right also shows sales per country/region, but sales has been disaggregated.

How could you calculate the 90th percentile of sales for each of these visualisations?

![Two charts display sales by country/region. One chart is a bar chart and the other is a scatterplot.](/tableau/current/en-gb/public/desktop/en-gb/Img/CalcsBasic_chart1.png)

The bar chart on the left is aggregated by SUM. Therefore, there is not enough detail in this view to use a table calculation. You can use a basic aggregate expression to calculate the 90th percentile of sales for each country in this example using the following formula:

PERCENTILE(\[Sales\], .90)

This results in a value for 90th percentile per country as a label for each bar.

![A horizontal bar chart displays sales by country.](/tableau/current/en-gb/public/desktop/en-gb/Img/CalcsBasic_chart2.png)

However, the chart on the right includes a data value for every sales order. A larger distribution and outliers are shown. There is enough detail in the view to use a table calculation.

You can calculate the 90th percentile of sales for each country by using a distribution band (equivalent to a table calculation). There is more context in this visualisation.

![A scatterplot displays sales by country.](/tableau/current/en-gb/public/desktop/en-gb/Img/CalcsBasic_chart3.png)

Both calculations achieve the same values, but the insights you gather from each differ based on the level of detail (the amount of data) in the visualisation.

  

### Basic expression or Level of Detail (LOD) expression?

If you don't have all the data you need on the visualisation, you need your calculation to be passed through to the data source. This means you must use a basic calculation or an LOD Expression.

If you answered **no** to [question 1](#q1) ask yourself this:

**Question 2**:

Does the granularity of your question match either the granularity of the visualisation or the granularity of the data source?

- If the answer is **yes**: Use a basic expression.
- If the answer is **no**: Use a Level of Detail (LOD) expression.

![A flowchart that shows the process for determining how to calculate data for a visualisation. If you have all the data values you need on the visualisation, use a table calculation. If you don't, ask yourself if the granularity of the question matches either the granularity of the visualisation or the granularity of the source. If it does, use a level of detail expression. If it doesn't, use a basic expression.](/tableau/current/en-gb/public/desktop/en-gb/Img/CalcsBasics_flowchart3.png)

##### **Example**

Consider the following visualisation. It shows the 90th percentile of sales for all orders in each country.

![A bar chart displaying the 90th percentile of sales by country.](/tableau/current/en-gb/public/desktop/en-gb/Img/CalcsBasic_chart10.png)

This example uses the Sample-Superstore data source that comes with Tableau. If you are familiar with the Sample-Superstore data source, you might know that there is one row of data per Order ID. Therefore, the granularity of the data source is Order ID. The granularity of the visualisation, however, is Country.

If you want to know what the 90th percentile value of sales is for orders in each country at the order ID level of granularity, you can use the following LOD expression:

 {INCLUDE \[Order ID\] : SUM(\[Sales\])}

You can then change the field to aggregate at the 90th percentile in the view.

To do so, click the field drop-down and select **Measure** > **Percentile** > **90**.

The following diagram demonstrates how the LOD Expression works in this case:

![A diagram that illustrates the relationship between aggregation and granularity.](/tableau/current/en-gb/public/desktop/en-gb/Img/CalcsBasics_diagram1.png)

1. The data starts completely aggregated at SUM(Sales) and then moves down to the Country level of detail: SUM(Sales) at Country.
2. The LOD calculation is applied and the data gains more granularity: SUM(Sales) at Country + Order ID.
3. The LOD calculation is aggregated to the 90th percentile: PCT90(SUM(Sales) at Country + Order ID)

The result is as follows:

![A horizontal bar chart displaying the 90th percentile of sales per order ID across various countries.](/tableau/current/en-gb/public/desktop/en-gb/Img/CalcsBasic_chart11.png)

### Table calculation or Level of Detail (LOD) expression?

When choosing between a table calculation or an LOD calculation, the process is very similar to choosing between a table calculation and a basic expression. Ask yourself the following questions:

_Do you already have all the data values you need on the visualisation?_

- If the answer is **Yes**, then use a table calculation.
- If the answer is **No**, then ask yourself: _Does the granularity of the question match either the granularity of the visualisation or the granularity of the data source?_ If the answer is **No**, then use an LOD calculation.

![A flowchart that shows the process for determining how to calculate data for a visualisation.](/tableau/current/en-gb/public/desktop/en-gb/Img/CalcsBasics_flowchart3.png)

### Table calculations only

There are some scenarios where only a table calculation will do. These include:

- Ranking
- Recursion (e.g. cumulative totals)
- Moving calculations (e.g. rolling averages)
- Inter-row calculations (e.g. period vs. period calculations)

If your analysis requires any of these scenarios, use a table calculation.

![A flowchart with steps for deciding what type of calculation to use.](/tableau/current/en-gb/public/desktop/en-gb/Img/CalcsBasics_flowchart4.png)

##### **Example**

Consider the following visualisation. It shows the average closing price for several stocks between September 2014 and September 2015.

![A line chart displays the closing prices of select companies over a year.](/tableau/current/en-gb/public/desktop/en-gb/Img/CalcsBasic_chart8.png)

If you want to see the number of times the closing price exceeded its record close value to date, you must use a table calculation, specifically a recursive calculation.

Why? Because table calculations can output multiple values for each partition of data (cell, pane, table), while basic and LOD expressions can only output a single value for each partition or grouping of data.

To calculate the number of times the closing price exceeded its record closing price for each stock, there are a few steps you need to take.

1. You need to consider all the previous values before to tell if you have reached a new maximum close value. You can do this with a RUNNING\_MAX function. For example, consider the following calculation computed using Day (across the table), titled **Record to Date**:
    
    RUNNING\_MAX(AVG(\[Close\]))
2. Next, you can flag the days when the record was broken using the following calculation computed using Day (across the table), titled **Count Days Record Broken**:
    
    IF AVG(\[Close\]) = \[Record to Date\]   
    THEN 1   
    ELSE 0   
    END
3. Finally, you can count these days using the following calculation computed using Day (across the table):
    
    RUNNING\_SUM(\[Count Days Record Broken\])
    
    When you add the final calculated field to the view in place of Avg(Close), you get something like this:
    
    ![A line chart that displays the frequency of a ticker symbol's appearance over time.](/tableau/current/en-gb/public/desktop/en-gb/Img/CalcsBasic_chart9.png)

  

### Continue to [Tips for Learning How to Create Calculations](https://help.tableau.com/current/public/desktop/en-gb/calculations_calculatedfields_understand_formulas.htm)

### Also in this series:

[Understanding Calculations in Tableau](https://help.tableau.com/current/public/desktop/en-gb/calculations_calculatedfields_understand.htm)

[Types of Calculations in Tableau](https://help.tableau.com/current/public/desktop/en-gb/calculations_calculatedfields_understand_types.htm)