---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c2688416f01cd5dda308d9e4fe39cd3b17726188726b58dab524e9e6b99ad7ec
title: Use Dynamic Axis Titles
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/dynamic_axis_titles.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/dynamic_axis_titles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 224467f50ff77ed8da0be2a6895309af38615edd5301e964a9822837c3077728
description: Use dynamic axis titles that update based on a parameter or field to communicate units accurately.
products:
  - Tableau Server
  - Tableau Cloud
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Use Dynamic Axis Titles

Tableau’s flexibility empowers authors to quickly analyse different data sets and visualise data differently for deeper analysis. But with that flexibility, comes the responsibility to communicate accurately the data that is used in a viz. For example, it’s critical to communicate the units of measure that change based on a parameter value. Imagine that you’re looking at a viz of the weather that shows a forecast of 25 degrees. In Fahrenheit, that forecast might be a great ski trip. But in Celsius, that forecast might call for a trip to the beach.

As an author, you can use Dynamic Axis Titles to update the axis title based on the value of a parameter or a single-value field (for example, an LOD calculation). If you use [swap parameters](https://help.tableau.com/current/pro/desktop/en-gb/parameters_swap.htm), the axis titles update to match the data being used.

## Supported field types

To be used as a Dynamic Axis Title, fields must be:

- A single-valued and a [fixed LOD calculation](https://help.tableau.com/current/pro/desktop/en-gb/calculations_calculatedfields_lod_fixed.htm)
- A parameter
- A constant calculated field
- A top 1 set

## Configure a dynamic axis title

1. From a Tableau sheet, drag a continuous field onto a shelf.
2. Double-click the axis to open the Edit Axis dialog.
3. Under the Axis Titles section, choose the field you want to use for your axis title from the list.
4. Close the Edit Axis dialog.

For a more complex use case, first follow the steps in [Example: Swap Measures Using Parameters](https://help.tableau.com/current/pro/desktop/en-gb/parameters_swap.htm). Then, follow these steps:

1. Double-click the X axis to open the Edit Axis dialog.
2. Under the Axis Titles section, select Parameter, and then choose the Placeholder 2 selector.
3. Close the Edit Axis dialog.
4. Repeat these steps for the Y axis using Placeholder 1.

Now, when the parameters are changed, the axes titles update to reflect the data being displayed.

## Understand limitations and edge cases

Dynamic axis titles are cleared when the viz type is changed using Show Me. Also if you use subtitles, then the subtitle appears after the Dynamic Axis Title, just as it does for custom titles. Automatic subtitles are populated only when you have a continuous date value axis that is filtered to a single year with at least two time periods. The dynamic axis title functionality doesn't work when using the worksheet in [Stories](https://help.tableau.com/current/pro/desktop/en-gb/stories.htm) (a sequence of visualisations that work together to convey information).