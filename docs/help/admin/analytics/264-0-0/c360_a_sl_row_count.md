---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a172c1eb59ab8df6613f15a2018e6c11dfb63924c9e141a38a986b9f6a42f6b
title: Row Count in Tableau Semantics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_row_count.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_row_count.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5113a08ba21c2998e3344a3d6215e345e31b7e452500db79a79ece7303952a33
description: Use the auto-generated row count measure to track the number of records in a data object. Include row counts in calculated fields for further analysis, reporting, or metrics. The row count automatically adjusts when you add filters or change the dimensions.
products:
  - Data 360
release: "264"
---
# Row Count in Tableau Semantics

Use the auto-generated row count measure to track the number of records in a data object. Include row counts in calculated fields for further analysis, reporting, or metrics. The row count automatically adjusts when you add filters or change the dimensions.

A data analyst can use the row count measure to compare the number of rows before and after a filter or change to make sure that data hasn’t been lost or removed in error.

When creating a report on customer orders, a business user can use the row count measure to show how many orders meet certain criteria, such as status or region. As filters are applied to the report, the row count reflects the updated total.

![For example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/images/icon_example.png)

For example

Use the formula COUNT(Orders) / COUNT(Email Engagement) to understand the conversion rate from email engagement to actual purchases