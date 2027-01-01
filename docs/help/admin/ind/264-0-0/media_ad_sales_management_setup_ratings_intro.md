---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b6aeb2e0afc70a3342172f606ba40492d95de49e9e200bc090338cd93ddeb99
title: Ratings KPIs for Linear Media Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_ratings_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_ratings_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b55a8f01ec840f0da81bd717f422b39b75622dabcb70fc76fd7f9f9cc61cbeb4
description: Maximize pricing integrity and operational efficiency in converged media environments by using ratings KPIs. Use ratings KPIs to calculate and show the projected performance and reach of linear media products. Planners can use ratings KPIs, such as Gross Rating Points (GRPs) to quantify total audience exposure and share to track the percentage of active viewers tuned into a specific program.
products:
  - Media
release: "264"
---
# Ratings KPIs for Linear Media Products

Maximize pricing integrity and operational efficiency in converged media environments by using ratings KPIs. Use ratings KPIs to calculate and show the projected performance and reach of linear media products. Planners can use ratings KPIs, such as Gross Rating Points (GRPs) to quantify total audience exposure and share to track the percentage of active viewers tuned into a specific program.

To calculate KPIs for linear media types, configure a decision table and an expression set by using the provided built-in templates.

Understanding how the Decision Table (DT) selects rows is critical when dealing with overlapping dates or missing values:

- When multiple rows potentially match the input dates, the system follows specific prioritization rules:
    
    | Scenario | InPut | lOGIC | RESULT |
    | --- | --- | --- | --- |
    | Direct Overlap | Start date is April 16, 2026 and end date is April 28, 2026 | If the input lies within multiple rows, the system picks the first row in the sort order. | First Row |
    | Boundary Shift | Start date is April 16, 2026 and end date is May 10, 2026 | If the end date exceeds the Valid From value of the first row, but falls within the second, the system selects the second row. | Second Row |
- If the optional Valid To is missing from the table or the media plan, Salesforce excludes the end date as a filtering criterion. Instead, Salesforce matches the media plan's start date with the table’s Valid From field. For example, if a table row lacks an end date, and you provide a start date of April 14, 2026, Salesforce returns the row based on the start date.

- **[Set Up Decision Table for Linear Media Ratings KPIs](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_ratings_decision_table.htm&release=264.0.0&type=5)**  
    The decision table defines the data source and conditions for your KPI projections.
- **[Set Up Expression Set for Linear Media Ratings KPIs](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_ratings_expression_set.htm&release=264.0.0&type=5)**  
    Configure expression set to define specifc KPI values and the calculation logic for linear media ratings. Before setting up the expression set, make sure that you've set up decision table to define the data source and conditions for your KPI projections.