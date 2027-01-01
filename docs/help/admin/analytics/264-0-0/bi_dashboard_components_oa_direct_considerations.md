---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4caeea8a44c1541b1f75cbf5fef2c2f2a50a36a7231ccd22371c2b8999b9de6a
title: Considerations for Direct Report Queries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_components_oa_direct_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_components_oa_direct_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8a56f0780d8e8b0c2789ef9045e0a7c5c5fdab61a73005df060426c7fe86612
description: Keep these considerations in mind when adding Lightning reports to CRM Analytics dashboards.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Considerations for Direct Report Queries

Keep these considerations in mind when adding Lightning reports to CRM Analytics dashboards.

- You can visualize report data in any dashboard widget except for date and range widgets. Currently, tabular and summary report formats are supported.
- When you change and save a report, those changes are visible in dashboards that use the report.
- Direct report queries support faceting, binding, data source linking, and saved views. Targeted faceting using direct report queries isn’t supported.
- Some report functionality isn’t available in a CRM Analytics dashboard, including record actions and column-level sorting. Also, direct report queries aren’t available in CRM Analytics notifications, subscriptions, and watchlists.
- Formula fields in a report only appear with the Grouping view. Formula fields don’t appear in the Details and Summary views.