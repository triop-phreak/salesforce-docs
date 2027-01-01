---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be72b033ed5c031a4472169c72e7b5da568c5225587e7b23de5c18fb9bdb90b4
title: Data 360 Reports and Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_rd_dc_reports_dashboards.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_rd_dc_reports_dashboards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee1cc19d62134673ee43c1af610d7ebff26d8980f05d03ddba1e054d53490e9f
description: Compare related data more easily in joined reports to uncover insights across different sources. Analyze global revenue consistently by comparing converted currency values across regions and business units. Spot customer sentiment trends faster to better understand customer experiences alongside business data.
products:
  - Cross Cloud
release: "264"
---
# Data 360 Reports and Dashboards

Compare related data more easily in joined reports to uncover insights across different sources. Analyze global revenue consistently by comparing converted currency values across regions and business units. Spot customer sentiment trends faster to better understand customer experiences alongside business data.

- **[Compare Data 360 Objects Side by Side with Data 360 Joined Reports](https://help.salesforce.com/s/articleView?id=release-notes.rn_data360_reports_joined_reports.htm&release=264.0.0&type=5)**  
    Analyze data from multiple Data Model Objects (DMOs) in one joined report instead of exporting data to a spreadsheet. Build separate blocks from report types based on different DMOs, and group them across blocks using a shared field to compare data side by side. For example, compare the Accounts report type and the Opportunities report type side by side, grouped by Industry, to identify market sectors with active opportunities and highlight potential untapped accounts.
- **[Report on Multiple Currencies in Data 360 Reports](https://help.salesforce.com/s/articleView?id=release-notes.rn_data360_reports_multicurrency.htm&release=264.0.0&type=5)**  
    Analyze global revenue more accurately with currency support in Data 360 reports. Users can view original and converted currency values in a selected report currency to compare data across regions and business units. In multi-currency orgs, Data 360 reports use converted values for totals, sorting, filtering, and grouping, helping teams analyze currency data consistently. After multiple currencies are enabled, you can’t turn off the setting.
- **[Identify Customer Sentiment in Data 360 Reports (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_data360_reports_customer_sentiment.htm&release=264.0.0&type=5)**  
    Use the AI\_SENTIMENT function in row-level or summary-level formulas in Data 360 reports to analyze customer feedback and identify sentiment trends without writing code or building data pipelines. By classifying unstructured text from support tickets, reviews, call transcripts, and other sources as Positive, Negative, Neutral, Mixed, or Unknown, you can quickly analyze customer experiences alongside your structured data.
- **[Perform Faster Drill-Downs with Dimensional Hierarchies in Data 360 Reports (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_data360_reports_dimensional_hierarchies.htm&release=264.0.0&type=5)**  
    Use dimensional hierarchies in Data 360 reports to move between levels of detail without manually adding or removing individual fields. For example, analyze sales by product category, and then drill down into subcategories and individual products to identify what’s driving changes in performance. You can then roll up to higher-level groups to gain a broader view of performance trends and changes. This feature is now generally available.
- **[See Relevant Report Data by Using Organizational Hierarchies in Data 360 Reports (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_data360_reports_org_hierarchies.htm&release=264.0.0&type=5)**  
    Filter Semantic Data Model reports to help your users focus on the report data that matters to their role. By defining role or manager hierarchies, you can provide a focused view of organizational data and simplify reporting across teams. Managers can easily analyze their team’s records or view all records.