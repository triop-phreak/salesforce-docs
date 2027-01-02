---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1fcc79a474b05a0a4dedd81f58c00e991240feede27c0ed07ce719e2e0239f0f
title: Stack Marks
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/public/desktop/viewparts_marks_stacking.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/en-us/viewparts_marks_stacking.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 453d167f9e3da7d1552ac9da3233f6a879efaa0dbcb215e1202ac77540b61e2d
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

![Stacked bar chart of profit by customer segment and shipping mode.](/tableau/next/en-us/public/desktop/en-us/Img/stackmarks_4.png)

## Example: Stacking Lines

Consider the data view shown below. It was created by placing a date dimension on the Columns shelf, placing a measure on the Rows shelf, and color-encoding the data by a dimension (that is, dropping a dimension on Color on the Marks card). Because the mark type is Line, the marks are not automatically stacked. Instead, they are drawn independently from the horizontal axis.

![Line chart of profit by customer segment.](/tableau/next/en-us/public/desktop/en-us/Img/stackmarks_2.png)