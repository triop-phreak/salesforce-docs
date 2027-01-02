---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d377670b424e081008441824132b805982b5458f293af552e20ca5057460327b
title: Stack Marks
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/viewparts_marks_stacking.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/viewparts_marks_stacking.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0d8ff03b41d3900a9e6527621486eec9dbe0b6c70c6da18e0b30d9242f953cc7
description: Understand how marks are stacked along a numeric axis.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Stack Marks

Stacking marks is relevant when your data view includes numeric axes. That is, at least one measure has been placed on the Rows or Columns shelves. When marks are stacked, they are drawn cumulatively along an axis. When marks are not stacked, they are drawn independently along an axis. That is, they are overlapping.

Stacking marks is particularly useful for bar charts which is why Tableau automatically stacks bars. You might find that stacking marks is useful for other marks such as lines as well.

You can control whether marks are stacked or overlapping in any given view by selecting the Analysis \> Stack Marks menu item.

You can either allow Tableau to automatically select whether the marks are stacked or you can specify On or Off. The default setting is Automatic. When you are in automatic mode, the Stack Marks menu shows whether stacked marks is on or off.

Selecting On or Off on the Stack Marks menu, switches into manual mode. Your selection remains throughout any changes you make to the view.

The following examples illustrate stacking marks.

## Example: Stacking Bars

Consider the stacked bars view shown below. It was created by placing a dimension on the Columns shelf, placing a measure on the Rows shelf, and color-encoding the data by a dimension (that is, dropping a dimension on Color on the Marks card).

![Stacked bar chart of profit by customer segment and shipping mode.](/tableau/current/en-us/public/desktop/en-us/Img/stackmarks_4.png)

## Example: Stacking Lines

Consider the data view shown below. It was created by placing a date dimension on the Columns shelf, placing a measure on the Rows shelf, and color-encoding the data by a dimension (that is, dropping a dimension on Color on the Marks card). Because the mark type is Line, the marks are not automatically stacked. Instead, they are drawn independently from the horizontal axis.

![Line chart of profit by customer segment.](/tableau/current/en-us/public/desktop/en-us/Img/stackmarks_2.png)