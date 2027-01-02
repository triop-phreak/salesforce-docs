---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f1e561212296be3efd951a61a23229eeaa3e08abcd5f566c4b100176431fd36
title: Object Graph Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/requests/connect-requests-object-graph-input.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-requests-object-graph-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 29127a721fd3b750ce1b28f501fe69d1c61043fa95e646b2b24ff392fd9ade93
products:
  - Industry Solutions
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
|`graphId`|String|The ID of the graph.|Required|66.0|
|`records`|[Object with Reference Input](https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-requests-object-with-reference-input.md)[]|List of the records to be ingested.|Required|66.0|

