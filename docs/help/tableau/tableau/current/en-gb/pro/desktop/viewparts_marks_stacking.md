---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2e8a3284516d8fb13cce2b24bc07bf8041d2bfeb76c111a28c183d2a33b9be15
title: Stack Marks
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/pro/desktop/viewparts_marks_stacking.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-gb/viewparts_marks_stacking.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d7888892f6aa2ae9e873c37f0f6394f42f92fcfb6347f29bf9f41c59d1c29b60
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

Consider the stacked bars view shown below. It was created by placing a dimension on the Columns shelf, placing a measure on the Rows shelf, and colour-encoding the data by a dimension (that is, dropping a dimension on Colour on the Marks card).

![Stacked bar chart of profit by customer segment and shipping mode.](/tableau/current/en-gb/pro/desktop/en-gb/Img/stackmarks_4.png)

## Example: Stacking Lines

Consider the data view shown below. It was created by placing a date dimension on the Columns shelf, placing a measure on the Rows shelf, and colour-encoding the data by a dimension (that is, dropping a dimension on Colour on the Marks card). Because the mark type is Line, the marks are not automatically stacked. Instead, they are drawn independently from the horizontal axis.

![Line chart of profit by customer segment.](/tableau/current/en-gb/pro/desktop/en-gb/Img/stackmarks_2.png)