---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 26db101ce349c07fa5d05d456ad5bb971ca73e9952080e7e33fcbcc8f81bf9c5
title: Understanding Visualization Behavior in Tableau Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_viz_builder_behavior.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz_builder_behavior.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 080a92101a695ad0f062a18ff147f3c4f8cf3641b333c2d817913eee7cadc317
description: Tableau Next uses field roles, field placement, and aggregation to determine how data is grouped, calculated, and visually represented. Learn how dimensions and measures shape a visualization and how aggregation affects its values and level of detail.
products:
  - Tableau Next
release: "264"
---
# Understanding Visualization Behavior in Tableau Next

Tableau Next uses field roles, field placement, and aggregation to determine how data is grouped, calculated, and visually represented. Learn how dimensions and measures shape a visualization and how aggregation affects its values and level of detail.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

- **[Dimensions and Measures in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz_builder_behavior.htm&release=264.0.0&type=5)**  
    In addition to a field’s data type, such as text, number, date, or Boolean, Tableau Next assigns a role to every field. The role identifies the field as either a dimension or a measure.

## Dimensions and Measures in Tableau Next

In addition to a field’s data type, such as text, number, date, or Boolean, Tableau Next assigns a role to every field. The role identifies the field as either a dimension or a measure.

### How Dimensions and Measures Shape a Visualization

Dimensions typically group or describe data. Common examples include product, region, and industry. Adding a dimension divides the data into distinct groups. These groups determine the visualization’s level of detail, and corresponding marks represent each group.

Measures typically contain quantitative values that Tableau Next can aggregate. Common examples include sales, profit, and quantity. When you add a measure, Tableau Next applies an aggregation, such as sum or average, and calculates the resulting value for each group in the visualization.

### Discrete and Continuous Fields

Tableau Next classifies dimensions and measures as either discrete or continuous. A discrete field contains separate, distinct values and creates headers when placed on rows or columns. A continuous field represents values across an uninterrupted range and creates an axis. Fields are blue when discrete and green when continuous.

Date fields are dimensions by default. They can be discrete when showing separate date parts, such as months, or continuous when showing change along a timeline.

Measures are usually continuous, while dimensions are usually discrete. However, dimensions can be continuous, and measures can be discrete. The field’s classification determines how Tableau Next shows its values in the visualization.

   
| Field Classification | How It Behaves | Common Examples | Use Case Example |
| --- | --- | --- | --- |
| Discrete dimension | Divides data into distinct categories and creates headers. | Product category, Region, Industry | Compare sales across product categories or regions. |
| Continuous dimension | Displays dimension values along a continuous axis. | Order Date displayed as a continuous timeline | Show how sales change over time. |
| Continuous measure | Displays aggregated quantitative values along a continuous axis. | `SUM(Profit)`, `AVG(Sales)` | Compare total profit or average sales across regions. |
| Discrete measure | Represents aggregated results as distinct values, such as headers or color categories. | `COUNT(Order ID)`, `COUNTD(Customer ID)` | Show order or customer counts as separate values. |

### Identifying and Changing Field Behavior

To identify a field’s role, select **Edit Properties** from the field’s context menu in the Data pane, and review **Field Type**.

![City field properties in Tableau Next Viz Builder showing Field Type as Dimension](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_viz_field_type_editproperties.png)

To identify how a field is used in a visualization, open the field’s context menu. You can also use the context menu to change the field from a dimension to a measure or from discrete to continuous, and vice versa.

![SUM(Profit) context menu in Tableau Next showing Measure as the field role](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_viz_field_type_contextmenu.png)

### When Fields Don’t Follow the Usual Pattern

Numeric fields such as IDs, postal codes, and years can be dimensions because their values identify or categorize data rather than represent quantities.

A measure can be discrete when you want to show aggregated results as distinct categories. For example, create a discrete measure named Sales Status that classifies each region’s total sales as Above Target or Below Target. Add Sales Status to **Color** to quickly identify regions that need attention.