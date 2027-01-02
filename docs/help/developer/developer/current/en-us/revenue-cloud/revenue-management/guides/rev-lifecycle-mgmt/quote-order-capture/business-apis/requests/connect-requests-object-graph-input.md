---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 685f763719016868d2564116ca6aad89737a3aa13897092540e99bfc35ad70ee
title: Object Graph Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/requests/connect-requests-object-graph-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-object-graph-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a05de9008a5d04b46b89e6b4cf80cc9e71c2bb98ec60e032da2c57d7928c3924
products:
  - Revenue Cloud
---

# Object Graph Input

Input representation of an sObject with a graph ID.

## JSON Example


```nolang
{
  "graph": {
    "graphId": "1",
    "records": [
      {
        "referenceId": "refOrder",
        "record": {
          "attributes": {
            "type": "Order",
            "method": "POST"
          }
        }
      }
    ]
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`graphId`|String|The ID of the graph.|Required|60.0|
|`records`|[Object with Reference Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-object-with-reference-input.md)[]|List of the records to be ingested.|Required|60.0|

