---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 98e9f3002a5e76b4398fb5d8cc4476df52dbb5f401de41974ab75ce221a4d871
title: Correct Data Errors or Combine Dimension Members by Grouping Your Data
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/sortgroup_groups.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/sortgroup_groups.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fa8e76ea34259d5e51a81b05b01f357b3bad4cfeedb4f56d0dbe896837acca74
description: Correct data errors or combine dimension members by grouping data.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Correct Data Errors or Combine Dimension Members by Grouping Your Data

If you are using groups to correct data errors (for example, to combine "CA" and "California") or to combine dimensions members (for example, to combine "East" and "West" regions), the easiest option is to select headers in the view.

1. Press and hold the CTRL or Shift key on the keyboard to multi-select headers in the view. On a Mac, press and hold the Command key.
2. To create a group, do one of the following:
    
    - On Tableau Desktop, click the Group button ![A paperclip attachment icon and a context menu icon.](/tableau/current/en-us/public/desktop/en-us/Img/ad-hoc1.png) on the toolbar, right-click and select Group or click the Group icon on the tooltip.
    - On Tableau Server or Tableau Cloud, click the Group icon on the tooltip.
    
    ![A bar chart with two rows and three columns. The first column is labeled Sub-Category and contains the values Accessories, Appliances, Art, Binders,](/tableau/current/en-us/public/desktop/en-us/Img/ad-hoc2.png)

The selected members are combined into a single member. In this example, the view now shows the SUM(Sales) across all binders, envelopes and fasteners as a single mark. A default is automatically constructed using the combined member names. The dimension on the Rows or Columns shelf is replaced with the new grouped field.

![A bar chart with two columns. The first column is labeled "Sub-Category" and contains the subcategories of products. The second column is labeled "Sales" and contains the sum of sales for each subcategory.](/tableau/current/en-us/public/desktop/en-us/Img/ad-hoc3.png)