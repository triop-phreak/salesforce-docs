---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bbdd119d19f0b24edd38c073cd6f9ebec1b9e9b21f62366758445b21d0affc70
title: Query Datasets with the Query API Endpoint
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_query_datasets_with_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_query_datasets_with_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 792996e76485cbcf34e39aace5e3dc577ea150be830ac5bd0979eaf09a267f2c
description: If your recipes write results to datasets, you can query the datasets using the Query API endpoint. Although this endpoint is part of the CRM Analytics REST API, you can use it to query datasets built with Data Pipelines. This endpoint supports SAQL and SQL queries. You can use this endpoint to create an application that queries data in datasets.
products:
  - Cross Cloud
release: "264"
---
# Query Datasets with the Query API Endpoint

If your recipes write results to datasets, you can query the datasets using the Query API endpoint. Although this endpoint is part of the CRM Analytics REST API, you can use it to query datasets built with Data Pipelines. This endpoint supports SAQL and SQL queries. You can use this endpoint to create an application that queries data in datasets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Salesforce Data Pipelines, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_note.png)

Note Other CRM Analytics REST API endpoints aren’t available without purchasing a CRM Analytics license.

#### See Also

- [_CRM Analytics Help_: Query Resource (API Endpoint)](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_query.htm)
- [_CRM Analytics Help_: CRM Analytics SAQL Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_saql.meta/bi_dev_guide_saql)
- [_CRM Analytics Help_: SQL for CRM Analytics Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_sql.meta/bi_dev_guide_sql/bi_sql_intro.htm)
- [_CRM Analytics Help_: CRM Analytics SDK Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_sdk.meta/bi_dev_guide_sdk/bi_sdk_apex.htm?search_text=SAQL)