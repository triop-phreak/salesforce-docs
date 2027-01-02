---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: abeb12a92b2cb6abed58dd2acdbf25a7e3b3dfbd852b960c51e4268063455637
title: Object Input Map
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/requests/connect-requests-object-input-representation-map.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-object-input-representation-map.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d67aa142b90868508df62cd0f081a9de67f7467c42b8d298603968d968676f98
products:
  - Revenue Cloud
---

# Object Input Map

Input representation of an sObject record in a key-value map format.

## JSON Example


```nolang
{
  "records": [
    {
      "referenceId": "refOrder",
      "record": {
        "attributes": {
          "type": "Order",
          "method": "PATCH",
          "id": "402xx000003KY5vJGH"
        },
        "Quantity": 5
      }
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version| | |
|----|----|-----------|--------------------|-----------------|--|--|
|`attributes`|Map \<String, String>|Configuration input for the record process. Valid values are `type` —Type of sales transaction such as Quote or Order; `method` —HTTP methods such as POST, PATCH, and DELETE; `id` —Unique identifier for the record. Required for PATCH and DELETE operations; `criteria` —Criteria to group order or quote line items. For example, group order or quote line items based on a monthly billing frequency; or `action` —Action to group order or quote line items. Valid values are `GroupBy`, `Group`, `Ungroup`, `GroupAll`, or `DeleteGroup`.|Required|60.0| | |

