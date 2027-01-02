---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 590cd40a1c88754abfb0946c8ea1fba555f625c66ed7957fcffcd6a3e0fc7f53
title: Object Input Map
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/requests/connect-requests-object-input-representation-map.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-requests-object-input-representation-map.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f22a95bc8b6e5241f518857bc4cd238ce76842502f62471d556c9ae300a3219a
products:
  - Industry Solutions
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
|`attributes`|Map \<String, String>|Configuration input for the record process. Valid values are:<ul><li>`type`—Type of sales transaction such as Quote or Order.</li><li>`method`—HTTP methods such as POST, PATCH, and DELETE.</li><li>`id`—Unique identifier for the record. Required for PATCH and DELETE operations.</li><li>`criteria`—Criteria to group order or quote line items. For example, group order or quote line items based on a monthly billing frequency.</li><li>`action`—Action to group order or quote line items. Valid values are:<ul><li>`GroupBy`</li><li>`Group`</li><li>`Ungroup`</li><li>`GroupAll`</li><li>`DeleteGroup`</li></ul></li></ul>|Required|60.0| | |

