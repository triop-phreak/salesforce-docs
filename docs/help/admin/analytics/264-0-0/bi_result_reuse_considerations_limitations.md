---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5133c20583c04dda516ca7de0a98f0f7a2fe8030dd93d3c1f70fe5dc221eb270
title: Considerations and Limitations for Result Reuse in Data 360 Live Queries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_result_reuse_considerations_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_result_reuse_considerations_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9fc8d3a2efd4e0a8cc4f6337d29198534c4f355c99a53b3158dfedd3fe5ddc5c
description: Keep these considerations and limitations in mind before reusing results for Data 360 live queries.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Considerations and Limitations for Result Reuse in Data 360 Live Queries

Keep these considerations and limitations in mind before reusing results for Data 360 live queries.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Considerations

- When results are reused, dashboards show a Last Refreshed timestamp for query results.
- Data 360 handles standard data updates. But when you turn on the reuse results setting, queries with date literals or volatile functions are reused during the timeout period without querying the database.
- To verify result reuse, check a query's response status to see if it came from a previous execution. You can also view the specific reason for the stale response, such as "uses volatile functions”.

## Limitations

- Dashboards with both legacy SQL and Data 360 SQL queries sometimes show inconsistent results.
- Only compact form and Data 360 SQL queries reuse results. Legacy free-form queries don't use this setting.
- Queries modified by faceting, sorting, or filters return fresher results than the original query because they trigger a new computation instead of reusing a previous result.
- Exported data reflects the same freshness as the dashboard. You can't override these settings during export.