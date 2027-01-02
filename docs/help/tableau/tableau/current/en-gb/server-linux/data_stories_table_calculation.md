---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4397563e6e25fc31a85f816d5928c8fce1310d548de390250067e062a29759fa
title: Use a Table Calculation in a Tableau Data Story
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/data_stories_table_calculation.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/data_stories_table_calculation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bc13358df3fde36eeda780544a73f75071041e09b4be439c52e1296b59d28472
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Use a Table Calculation in a Tableau Data Story

**Important changes for Tableau Data Stories**

Tableau Data Stories were retired in Tableau Desktop, Tableau Cloud and Tableau Server in January of 2025 (2025.1). With advances in natural language technologies, we're developing an improved interface that will make it easier to ask questions of your data and stay on top of changes. For more information, see [How Tableau Pulse powered by Tableau AI is Reimagining the Data Experience](https://www.tableau.com/en-gb/blog/tableau-pulse-and-tableau-ai).

You can use a Table Calculation as a measure in a Tableau Data Story in addition to the measure that you used to create the table calculation.

1. From the Marks card, click on the right side of your field to open a menu, and click Quick Table Calculation.  
      
    ![The menu that opens when you right-click in a field in the Marks card. Quick Table Calculation is selected.](/tableau/current/en-gb/server-linux/en-gb/Img/data_stories_quick_tablecalc.png)

1. After you create your table calculation, drag it to Measures in the Data pane and rename it.  
      
    ![An animation of dragging the calculation from the shelf to the Data pane.](/tableau/current/en-gb/server-linux/en-gb/Img/data_stories_tablecalc_1.gif)

1. Drag your original measure (e.g. Sales) back to the Rows shelf, and then drag your new calculation (e.g. Sum of Sales) into the Tooltip. Your visualisation may remain the same, but you now have access to the new measure.  
      
    ![An animation of dragging the measure to the shelf.](/tableau/current/en-gb/server-linux/en-gb/Img/data_stories_tablecalc_2.gif)

1. Go to your dashboard and drag the Data Story object onto the dashboard. Both measures appear when creating your story.