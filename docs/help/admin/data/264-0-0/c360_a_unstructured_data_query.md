---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fcf68dfe25076139fdb43a16d24b903036569b47831526b9bab59e8c6d8253ec
title: Query Unstructured Data Using Query API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_unstructured_data_query.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_data_query.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eeeffa7d4fac2a49ef9db7885728eb72d4e8105bce77a7a257cb1e2d26392a55
description: Use Query API to retrieve a URL to view unstructured data files. Queries return a presigned URL that you can open in your browser.
products:
  - Data 360
release: "264"
---
# Query Unstructured Data Using Query API

Use Query API to retrieve  a URL to view unstructured data files. Queries return a presigned URL that you can open in your browser.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

Query API supports this special query operator: `GET_PRESIGNED_URL`: Returns a presigned URL.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Presigned URLs are only available for Amazon S3 and Cloud Storage.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

Use this syntax to retrieve an object from an external blob store.

```
SELECT get_presigned_url('<Your Directory_Table UDMO>', udmo.ResolvedFilePath__c, <TTL>) from <Your Directory_Table DMO> as udmo;
```

Where:

- <Your Directory\_Table UDMO> is a string that represents the name of the Directory Table.
- <TTL> an integer that specifies the amount of time in seconds the requested object is available. The maximum TTL is 1,800 seconds (30 minutes).