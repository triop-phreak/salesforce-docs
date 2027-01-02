---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dd3d22f1839caac1d1f456a172067baf55eb59914d6882b23505c5fb36a47362
title: Move Marks
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/public/desktop/move_marks.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/en-us/move_marks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 404390fb43cadc101f690b955fe1cec185a3a82d999e1c5679931808a62e2ba9
description: Move marks forward or backward in a dual-axis view to control overlap.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Move Marks

In a dual-axis view that contains many marks, some marks can become hidden behind others, making it difficult to see details in your view. Tableau provides a **Move Marks** option to move selected marks forward or backward, depending on the axis that you select.

To move marks forward or backward, right-click on one of your axes and select one of the following options:

- Move Marks to Front
- Move marks to Back

### Example - Move marks forward

In this example, suppose you have a view that uses the Circle mark type on a dual axis and shows department Sales and Profit for each Category.

The shape of each mark represents Sales and Profit, while Category is encoded as Color. The right axis represents the Sales mark, while the left represents the Profit mark.

Because the profit marks are in front, it is difficult to see the Sales marks in the Office Supplies category.

To move the Sales marks in front of the Profit marks, do the following:

1. Right-click on the Sales axis.
2. Select Move marks to front from the context menu.
    
    ![Axis context menu with option to move marks to front selected.](/tableau/next/en-us/public/desktop/en-us/Img/movemarks_front.png)
    
    By moving the Sales mark to the front, you can now see that rubber bands are below $100,000 in sales, whereas they were nearly invisible before.
    
    ![A scatter plot and a bubble chart displaying profit and sales data, categorized by product and sub-product lines. A callout box draws attention to the specific figures for Office Supplies.](/tableau/next/en-us/public/desktop/en-us/Img/movemarks_front2.png)