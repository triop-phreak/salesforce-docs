---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b380fe918f007120a5b6b3211c16ec988c7b626ed616e33e337d961153ee199
title: Analyzing Data with Radial Charts in Tableau Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_radial_charts_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_radial_charts_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2a0d456a4fb55fea3342e1368a38d977e538cd209984420ad99e67a658d345c
description: Radial charts use a circular layout to organize and show data around a central point. Different radial chart types are designed to support different analytical needs. Use them to compare parts to a whole, identify cyclical patterns, evaluate progress toward goals, and visualize recurring trends.
products:
  - Tableau Next
release: "264"
---
# Analyzing Data with Radial Charts in Tableau Next

Radial charts use a circular layout to organize and show data around a central point. Different radial chart types are designed to support different analytical needs. Use them to compare parts to a whole, identify cyclical patterns, evaluate progress toward goals, and visualize recurring trends.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

Choose a radial chart based on the type of analysis that you want to perform.

 
| Chart type | Use IT to... |
| --- | --- |
| Pie chart | Compare how individual values contribute to a whole. |
| Donut chart | Combine a part-to-whole view with a prominent total or KPI value. |
| Nightingale rose chart | Review values across equal, cyclical time periods and highlight differences in magnitude. |
| Radial bar chart | Track progress toward goals across multiple entities. |
| Radial heatmap | Identify hotspots, gaps, or intensity across cyclical time periods and categories using color. |
| Spoke bar chart | Evaluate recurring patterns across cyclical or periodic data. |

- **[Compare Contributions to a Total with Pie Charts](https://help.salesforce.com/s/articleView?id=analytics.tua_create_piechart_how_to.htm&release=264.0.0&type=5)**  
    Compare how individual values contribute to a total in a Tableau Next pie chart. Use pie charts when you want to analyze a small number of values that together make up an aggregate. For example, visualize website visits by traffic source to understand how each source contributes to total website traffic.
- **[Show Part-to-Whole Relationships with Donut Charts](https://help.salesforce.com/s/articleView?id=analytics.tua_create_donutchart_how_to.htm&release=264.0.0&type=5)**  
    Use donut charts in Tableau Next to compare how categories contribute to an overall total. Include additional dimensions to analyze contributions at a finer level of detail while preserving the main categories. Optionally show a KPI in the center of the chart to highlight the total value. You can also add the visualization to a dashboard to provide business context alongside other key metrics. For example, create a donut chart to compare sales by product category and highlight total sales with a KPI in the center.
- **[Analyze Seasonal Patterns with Nightingale Rose Charts](https://help.salesforce.com/s/articleView?id=analytics.tua_create_nightingale_rose_how_to.htm&release=264.0.0&type=5)**  
    Compare values across equal, cyclical time periods to highlight differences in magnitude with a Tableau Next Nightingale rose chart. Include additional dimensions to compare patterns across groups while preserving the cyclical sequence. For example, visualize monthly sales by region to identify seasonal peaks and compare sales patterns across regions throughout the year.
- **[Compare Progress Toward Goals with Radial Bar Charts](https://help.salesforce.com/s/articleView?id=analytics.tua_create_radial_bar_how_to.htm&release=264.0.0&type=5)**  
    Visualize how close each entity is to reaching its goal in a compact circular layout with a Tableau Next radial bar chart. The chart's common scale makes it easy to compare relative performance and quickly identify leaders and areas that need attention. For example, review quota attainment by sales representatives to identify the top performers against their annual sales goals.
- **[Identify Hotspots Across Cyclical Time Periods with Radial Heatmaps](https://help.salesforce.com/s/articleView?id=analytics.tua_create_radial_heatmap_how_to.htm&release=264.0.0&type=5)**  
    Surface trends, gaps, and intensity across equal, cyclical time periods with a Tableau Next radial heatmap. Use color to reveal variations in a measure across categories while preserving the cyclical sequence. For example, visualize weekly case volume by support channel to identify seasonal peaks, quieter periods, and recurring patterns throughout the year.
- **[Evaluate Cyclical Patterns with Spoke Bar Charts](https://help.salesforce.com/s/articleView?id=analytics.tua_create_radial_spoke_how_to.htm&release=264.0.0&type=5)**  
    Quickly identify recurring patterns and changes across cyclical or periodic data with a Tableau Next spoke bar chart. Bars extend outward from a central hub, with each spoke typically representing a regular interval in a recurring cycle. For example, visualize monthly order counts to identify seasonal peaks and slower periods during a fiscal year.
- **[Analyze Performance Across Multiple Measures with Radar Charts](https://help.salesforce.com/s/articleView?id=analytics.tua_create_radar_chart_how_to.htm&release=264.0.0&type=5)**  
    Compare entities across multiple measures with radar charts in Tableau Next. Evaluate results side by side to quickly identify strengths, weaknesses, and overall performance patterns using their distinctive shapes. For example, compare sales representatives across measures such as quota attainment, win rate, and customer satisfaction scores.
- **[Reveal Recurring Trends in Radial Line Charts](https://help.salesforce.com/s/articleView?id=analytics.tua_create_radial_line_chart_how_to.htm&release=264.0.0&type=5)**  
    Use a Tableau Next radial line chart to visualize a measure over a repeating sequence and identify cyclical or seasonal patterns. Compare multiple groups across the same cycle to see where trends align or differ. Because the beginning and end of the sequence appear next to each other, you can see whether trends continue or change across the cycle boundary.