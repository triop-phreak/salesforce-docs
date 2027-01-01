---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d02b479987e46d0184e7d1ddcbcbe609689c685f2f2186dbd7052ca7d16a51f7
title: Filter Local Data Synced to CRM Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_connectors_salesforce_local_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_salesforce_local_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76deaeeb7c7117e51f524f3335e532c4d92b82c99cd107befb68a95f66db954e
description: Exclude unnecessary or sensitive data from syncing to CRM Analytics with data sync filters. Filters run on the source object and speed up data sync by pulling only the data you need into CRM Analytics. If you want to use excluded data in the future, use a dataflow or recipe filter to limit the data shown in a dataset instead of a data sync filter.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Filter Local Data Synced to CRM Analytics

Exclude unnecessary or sensitive data from syncing to CRM Analytics with data sync filters. Filters run on the source object and speed up data sync by pulling only the data you need into CRM Analytics. If you want to use excluded data in the future, use a dataflow or recipe filter to limit the data shown in a dataset instead of a data sync filter.

1. From the Data Manager's Connections tab, select the connection containing the object to filter.
    
    If you have many connections, use the search box to find the connection and object.
2. Click the name of the object to filter.
3. Click **Data Sync Filter**.![The edit object dialogue with the Data Sync Filter tab highlighted and an example filter added.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/sdp_connectors_data_sync_filter_tab.png)
4. Enter the filter.
    
    Always wrap the filter statement in parentheses to avoid SOQL syntax errors.
5. Click **Save**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_example.png)

Example Salesforce local object filters use the SOQL WHERE clause expression as described in the [SOQL and SOSL Reference](https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-select-conditionexpression.html). For example, `"((FiscalQuarter = 2 OR FiscalQuarter = 3) AND Amount > 1000 AND Amount <= 20000")`.