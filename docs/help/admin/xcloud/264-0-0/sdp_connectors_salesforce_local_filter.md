---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ef2017e7d32b2a231c906de82a45cb4406577929526ce5b8394509de00f0cfb
title: Filter Local Data Synced to Data Pipelines
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_connectors_salesforce_local_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_salesforce_local_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 000c61a8da8e28616a8f63944f0eb981b7bfe20fd89b33c03d80c6199da081ac
description: Exclude unnecessary or sensitive data from syncing to Data Pipelines with data sync filters. Filters run on the source object and speed up data sync by pulling only the data you need into Data Pipelines. If you want to use excluded data in the future, use a recipe filter to limit the dataset data instead of a data sync filter.
products:
  - Cross Cloud
release: "264"
---
# Filter Local Data Synced to Data Pipelines

Exclude unnecessary or sensitive data from syncing to Data Pipelines with data sync filters. Filters run on the source object and speed up data sync by pulling only the data you need into Data Pipelines. If you want to use excluded data in the future, use a recipe filter to limit the dataset data instead of a data sync filter.

1. From the Data Manager's Connections tab, select the connection containing the object to filter.
    
    If you have many connections, use the search box to find the connection and object.
2. Click the name of the object to filter.
3. Click **Data Sync Filter**.![The edit object dialogue with the Data Sync Filter tab highlighted and an example filter added.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/sdp_connectors_data_sync_filter_tab.png)
4. Enter the filter.
    
    Always wrap the filter statement in parentheses to avoid SOQL syntax errors.
5. Click **Save**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_example.png)

Example Salesforce local object filters use the SOQL WHERE clause expression as described in the [SOQL and SOSL Reference](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_select_conditionexpression.htm). For example, `"((FiscalQuarter = 2 OR FiscalQuarter = 3) AND Amount > 1000 AND Amount <= 20000")`.