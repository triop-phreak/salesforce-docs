---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b8730854c1dcf797ed27f3b8acc31fbe2ed3d837c9cde2975cadf2e2a9888e47
title: Correct Data Errors or Combine Dimension Members by Grouping Your Data
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/pro/desktop/sortgroup_groups.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-gb/sortgroup_groups.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6129af2a8cab049934c881c512ec2db43a129e8aae21d82e052555d22bc8c34b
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
    
    - On Tableau Desktop, click the Group button ![A paperclip attachment icon and a context menu icon.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ad-hoc1.png) on the toolbar, right-click and select Group or click the Group icon on the tooltip.
    - On Tableau Server or Tableau Cloud, click on the Group icon on the tooltip.
    
    ![A bar chart with two rows and three columns. The first column is labelled Sub-Category and contains the values Accessories, Appliances, Art, Binders.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ad-hoc2.png)

The selected members are combined into a single member. In this example, the view now shows the SUM(Sales) across all binders, envelopes and fasteners as a single mark. A default is automatically constructed using the combined member names. The dimension on the Rows or Columns shelf is replaced with the new grouped field.

![A bar chart with two columns. The first column is labelled "Sub-Category" and contains the subcategories of products. The second column is labelled "Sales" and contains the sum of sales for each subcategory.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ad-hoc3.png)