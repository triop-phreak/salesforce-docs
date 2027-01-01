---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac70568ee4a036f0c38843bda11ae674057b0b8acc91411b7af554ced8d1be61
title: CRM Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_bi_analytics_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_analytics_cloud.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d97bd3a8818237b398c232b9cd739b671c0b26aac7fcd161d263dcf9e0310548
description: CRM Analytics enhancements include new and updated features for dashboards, lenses, analytics apps, and data integration.
products:
  - Cross Cloud
release: "262"
---
# CRM Analytics

CRM Analytics enhancements include new and updated features for dashboards, lenses, analytics apps, and data integration.

- **[Generate Semantic Models Using the CRM Analytics Metadata Bridge](https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_analytics_metadata_bridge.htm&release=262.0.0&type=5)**  
    Use the CRM Analytics Metadata Bridge to create a semantic layer from your most-used CRM Analytics dashboards. The bridge analyzes your dashboards, creates the relevant objects in Data 360, and generates a valid semantic model from your CRM Analytics data in four steps: selection of source CRM Analytics dashboards, data lake object (DLO) creation, data model object (DMO) mapping, and semantic model generation. Use your semantic model in your Tableau Next workspace to build metrics, visualizations, based on the semantic layer and provide your users with conversational analytics.
- **[Extend an Existing Semantic Model with CRM Analytics Dashboards (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_analytics_metadata_bridge_extend.htm&release=262.0.0&type=5)**  
    Use the CRM Analytics Metadata Bridge to add data from your CRM Analytics dashboards to an existing Customer 360 (C360) semantic model in Tableau Next, without changing the original model. The extend flow analyzes your most-used dashboards, compares them against a base semantic model, and generates a new semantic model that includes only the additional objects and fields you select.
- **[Analytics Experience and Visualizations](https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_app_building.htm&release=262.0.0&type=5)**  
    Get insights from Data 360 data more efficiently in more places. This release adds support for Experience Cloud embedding and live query reuse. You can also tailor your data views with selective totals in compare tables, utilize multi-text filters, perform advanced Semi and Anti joins, and print large dashboards completely.
- **[Analytics Data Integration](https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_integrate_data.htm&release=262.0.0&type=5)**  
    Inspect your Data Prep recipes for performance and troubleshooting. Export recipe schedules for your external calendar. Upload and download your recipes directly from Data Manager. Write to multiple Data 360 data lake objects in a single recipe.