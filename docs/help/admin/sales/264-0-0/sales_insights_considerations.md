---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c5786295e59994c569a47496599827d3560ed742c4e197e8281fe424336156b
title: Requirements and Considerations for Setting Up Sales Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_insights_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_insights_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21640b1f9eaa3ca34140474b06243ae22d2b5969f7011cbc56b008dd032f36cb
description: Before setting up Sales Insights, take into account these requirements and considerations.
products:
  - Sales Cloud
release: "264"
---
# Requirements and Considerations for Setting Up Sales Insights

Before setting up Sales Insights, take into account these requirements and considerations.

## Requirements for Role Hierarchy and Row-Level Security (RLS)

Data 360 and Tableau Next support role hierarchy and row-level security. These data policies must be set up on the data model objects (DMO) in Data Governance in Data 360as a prerequisite to app setup.

Role hierarchy must be set up with at least two layers. For example, you can have at least one Sales Manager and one Sales Rep. For more information about creating role-based access for Data 360 objects, see [Create a Role-Based Access Control Policy in Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_create_rbac_access_control_policy.htm&language=en_US).

For more information about row-level security, see [Add Row-Level Security with a Data Governance Policy](https://help.salesforce.com/s/articleView?id=sales.sales_insights_role_access.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/images/icon_note.png)

Note You might experience a fifteen-minute latency when updating row level security or role hierarchy changes.

## Requirements for Forecast and Quota Data

The Forecast version of Sales Insights has dashboards that are populated with forecast data from Salesforce Forecasting, a feature of Sales. Salesforce Forecasting must be enabled and configured to use the Forecast version of Sales Insights. For more information, see [Salesforce Forecasting](https://help.salesforce.com/s/articleView?id=sales.forecasts3_intro.htm&language=en_US).

When you set up Salesforce Forecasting, you create and activate a forecast type. The Forecast version of Sales Insights supports the Opportunity forecast type with Role Hierarchy. Territory forecasts and Opportunity split-based forecasts aren’t supported.

- For a role hierarchy-based forecast, go to **Setup > Forecasts Hierarchy** and assign forecast managers to at least two layers.
- Go to **Forecasts > Quota** and load at least one quota value for your forecast type. The measure you use in your forecast type must have historical trending enabled on the opportunity object.

## Requirements to Use a Standard Fiscal Year

If you use a standard fiscal year, be sure to enable the fiscal year configuration for Data 360.

## Considerations for Multicurrency

Multicurrency isn’t currently supported.

## Considerations for Data Spaces

You can install Sales Insights in multiple data spaces. Make sure that the C360 Semantic Model is also installed in the data spaces where you install Sales Insights.

## Considerations for Mobile

Use the Salesforce mobile app to view metrics and dashboards on mobile.

## Localization Considerations

Runtime localization limitations for Included Apps, also known as Tableau Next Apps for Salesforce, are covered in [Tableau Next Considerations, Guidelines, and Limits](https://help.salesforce.com/s/articleView?id=analytics.tua_limits_and_guidelines.htm&language=en_US).