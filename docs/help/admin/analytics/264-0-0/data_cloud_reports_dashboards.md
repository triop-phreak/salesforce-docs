---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d8d35bd29669ebfd561d0766269328936145064589867b955e6e117181cd706
title: Data 360 Reports and Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/data_cloud_reports_dashboards.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.data_cloud_reports_dashboards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f5d96aa41a85455299c3925d5bc24f741ab679bec8e00641d0bb096d1cb9b0f
description: Create standard reports on single or multiple related data model objects (DMOs) or Calculated Insights, or build a custom report type on DMO fields and records from Data 360. Visualize KPIs and trends from Data 360 reports in your dashboards.
products:
  - Cross Cloud
release: "264"
---
# Data 360 Reports and Dashboards

Create standard reports on single or multiple related data model objects (DMOs) or Calculated Insights, or build a custom report type on DMO fields and records from Data 360. Visualize KPIs and trends from Data 360 reports in your dashboards.

Watch video demos: [![Watch video demo icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/resources-global/_corporate/images/play_btn.png) Series: Find Answers to Business Questions with Data 360 Reports](https://salesforce.vidyard.com/watch/FHRkHt3aqpKzhpoeG35dhw)

Learn with Trailhead: [![Learn with Trailhead](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/resources-global/_corporate/images/trail_icon.png)Introduction to Data 360 Reports](https://trailhead.salesforce.com/modules/introduction-to-data-cloud-reports)

- **[Create a Standard Report on Data 360 Objects](https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_dashboards_create_standard_reports.htm&release=264.0.0&type=5)**  
    Create standard reports on calculated insights, semantic models, or single data model objects (DMOs) to determine which areas of your business to focus on.
- **[Data 360 Report Examples](https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_dashboards_examples.htm&release=264.0.0&type=5)**  
    Find answers to business questions with Data 360 reports. These examples illustrate how different industries can use Data 360 reports to identify which customers or areas of business to focus on.
- **[Compare Data Across Data Model Objects with Joined Reports](https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_joined_reports.htm&release=264.0.0&type=5)**  
    Use joined reports to compare data from multiple Data Model Objects (DMOs) in a single report. Create separate report blocks from report types based on different DMOs, and group them across blocks using a shared common field to compare data side by side.
- **[Distribute Reports and Dashboards on Semantic Data Models with First-Generation Managed Packages](https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_dashboards_create_managed_packages.htm&release=264.0.0&type=5)**  
    You can deploy semantic model reports and dashboards from a source org to a target org when the semantic model is located in the same dataspace in both orgs.
- **[Deploy Reports and Dashboards on Semantic Data Models Using Change Sets](https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_dashboards_distribute_with_change_sets.htm&release=264.0.0&type=5)**  
    You can deploy semantic model reports and dashboards from a sandox to a production org using an outbound change set.
- **[Create a Data 360 Report on Calculated Insight Object History (Beta)](https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_dashboards_cio_history_reporting.htm&release=264.0.0&type=5)**  
    Analyze historical data trends by building reports on Calculated Insight Object (CIO) history. Compare metric snapshots across different time periods. CIO history reports support only aggregated tables, such as summary or matrix tables. Detail rows aren't supported.
- **[Dimension Hierarchies in Data 360 Reports](https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_dashboards_dimension_hierarchies.htm&release=264.0.0&type=5)**  
    Hierarchies in Data 360 Reports improve data exploration and reporting efficiency. By structuring related data fields, hierarchies save you from manually selecting each field and help you find answers faster.
- **[Currency Support in Data 360 Reports](https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_multicurrency_support.htm&release=264.0.0&type=5)**  
    Data 360 reports support the currency data type. Reporting behavior depends on whether the org uses a single currency or multiple currencies. Currency support works across Data Model Objects, Calculated Insights, and Semantic Data Models.
- **[Use Organizational Hierarchies in Data 360 Reports (Beta)](https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_org_hierarchies.htm&release=264.0.0&type=5)**  
    Use organizational hierarchies in Semantic Data Model reports to analyze data based on role or manager relationships defined in your semantic model. This is useful when your users need to view report data scoped to their position in your company. For example, managers can view records for users below them in the hierarchy, or view all records without hierarchy-based filtering.
- **[Add an AI Sentiment Formula to a Data 360 Report (Beta)](https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_add_ai_sentiment_function.htm&release=264.0.0&type=5)**  
    Add the `AI_SENTIMENT` function in a Data 360 report to analyze unstructured text fields, such as support tickets, customer reviews, or survey responses, and return a sentiment classification for each record.
- **[Billing Considerations for Data 360 Reports and Dashboards](https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_dashboards_usage_billing.htm&release=264.0.0&type=5)**  
    Use of Data 360 Reports and Dashboards impacts the consumption of credits in these usage types.
- **[Data 360 Reports and Dashboards: Limits and Limitations](https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_dashboards_limits.htm&release=264.0.0&type=5)**  
    These limits and limitations apply to Data 360 reports and dashboards.
- **[Considerations for Data 360 Reports on Calculated Insights](https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_calculated_insights_limits.htm&release=264.0.0&type=5)**  
    Keep these considerations in mind when working with Data 360 reports on calculated insights.
- **[Adding Calculated Columns with Einstein Report Formula Generation](https://help.salesforce.com/s/articleView?id=analytics.rd_dc_genai_report_formula_generation.htm&release=264.0.0&type=5)**  
    Einstein Report Formula Generation can help you with the technical work of creating row-level and summary formulas. Describe a calculation in simple terms, and Einstein generative AI discovers the relevant data and suggests a formula.