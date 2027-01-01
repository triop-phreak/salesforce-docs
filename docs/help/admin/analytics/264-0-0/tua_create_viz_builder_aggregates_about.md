---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30772b5a67af66741f33d9d5fd295d71a1e1436ce61dc107b337da14ead7bc2e
title: Understanding Aggregation in Tableau Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_viz_builder_aggregates_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz_builder_aggregates_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a718e29d089ceffe7cb457a1b6f730cb4581ba65b9a3061a29780c078d72271
description: Aggregation combines multiple data values into a single summarized value, helping you analyze totals, averages, counts, and other measures across your data. Tableau Next automatically aggregates measures when you add them to a visualization. For example, you can aggregate sales data to calculate total revenue, average order value, or the number of transactions.
products:
  - Tableau Next
release: "264"
---
# Understanding Aggregation in Tableau Next

Aggregation combines multiple data values into a single summarized value, helping you analyze totals, averages, counts, and other measures across your data. Tableau Next automatically aggregates measures when you add them to a visualization. For example, you can aggregate sales data to calculate total revenue, average order value, or the number of transactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

![Tableau Next bar chart showing SUM(Profit) by category and sub-category](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_viz_agg_display.png)

These examples show how different business areas can use aggregation to analyze data.

  
| Business area | Aggregation | Use case |
| --- | --- | --- |
| Sales | Sum | Calculate total sales revenue across regions. |
| Marketing | Average | Determine the average cost of a marketing campaign. |
| Service | Count | Count the number of customer support cases. |

## How Aggregation Works

When you add a measure to a visualization, Tableau Next applies the default aggregation specified in the semantic model. If the semantic model doesn't specify a default aggregation, Tableau Next uses Sum.

You can change a measure's aggregation to calculate and display different summaries of the same data.

## Supported Aggregations

The following aggregation functions are available in Tableau Next. The available options depend on the field's data type and its placement in the visualization.

 
| Aggregation | Definition |
| --- | --- |
| Sum | Calculates the total of all values. |
| Average | Calculates the arithmetic mean of the values. |
| Minimum | Returns the smallest value. |
| Maximum | Returns the largest value. |
| Count | Counts the non-null values. |
| Count (Distinct) | Counts the unique, non-null values. |
| Median | Returns the middle value when values are sorted. |
| Std. Dev. | Calculates the sample standard deviation. |
| Std. Dev. (Pop.) | Calculates the population standard deviation. |
| Variance | Calculates the sample variance. |
| Variance (Pop.) | Calculates the population variance. |

## Changing a Measure's Aggregation

You can change a measure's aggregation from its context menu on the Rows shelf, Columns shelf, or Marks card. Select the aggregation you want to apply.

![The Sum (Profit) field’s context menu on the Rows shelf showing available aggregation options in Tableau Next](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_viz_agg_context_menu.png)

The field label updates to reflect the selected aggregation. For example, changing the aggregation for Sales from Sum to Average changes `SUM(Sales)` to `AVG(Sales)`.

## How Dimensions Affect Aggregation

The dimensions in a visualization determine the level of detail at which measures are aggregated. Adding dimensions breaks down the aggregated values into more detailed groups without changing the aggregation function.

For example, `SUM(Sales)` shows total sales across all regions. Adding Region shows total sales for each region, while adding City breaks down those totals further by city.

- **[Understanding USERAGG in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz_builder_aggregates_about.htm&release=264.0.0&type=5)**  
    Tableau Next uses USERAGG to identify calculated fields that contain aggregate functions. Unlike regular measures, which you can aggregate using functions, such as sum or average, USERAGG calculations already define how to aggregate their values. Use aggregate calculated fields to analyze relationships between summarized values, such as profitability, without calculating each record individually. For example, create a profit margin calculation that divides total profit by total sales, and add it to a visualization to see USERAGG with the field name.

## Understanding USERAGG in Tableau Next

Tableau Next uses USERAGG to identify calculated fields that contain aggregate functions. Unlike regular measures, which you can aggregate using functions, such as sum or average, USERAGG calculations already define how to aggregate their values. Use aggregate calculated fields to analyze relationships between summarized values, such as profitability, without calculating each record individually. For example, create a profit margin calculation that divides total profit by total sales, and add it to a visualization to see USERAGG with the field name.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

### How USERAGG Works in a Visualization

When you add an aggregate calculated field to Rows, Columns, or the Marks card, Tableau Next shows USERAGG with the field name.

USERAGG calculations provide quick table calculation options, such as running total, difference, percent difference, percent of total, rank, and moving average. For example, apply the percent difference to a profit margin calculation to compare profitability across consecutive months.

![USERAGG profit margin field on Columns with quick table calculation options expanded](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_viz_useragg_context_menu.png)

### How Dimensions Affect USERAGG Results

USERAGG calculations use the dimensions in a visualization to determine the level of detail for their results. When you add or remove dimensions, Tableau Next recalculates the aggregated values for each group.

For example, a profit margin calculation provides results for each region when you add region to a visualization. Adding category calculates a separate profit margin for each combination of region and category.

You can analyze the same calculation at different levels of detail without changing its formula.

![Profit margin visualization grouped by region and category, with USERAGG on Columns](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_viz_useragg_display.png)

### Row-Level vs. Aggregate Calculations

Tableau Next handles calculated fields differently depending on whether their formulas contain aggregate functions.

| Calculation Type | Example | How it Works |
| --- | --- | --- |
| Row-level | `[Sales] - [Cost]` | Calculates profit for each record. You can then apply an aggregation, such as sum or average. |
| Aggregate | `SUM([Profit]) / SUM([Sales])` | Calculates profit margin using aggregated values. Tableau Next shows USERAGG. |