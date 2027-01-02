---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b6f7b943fc57d216b836ccd7bb77d8e36413e1965bb932b52a49d57578a9ac6a
title: Fields Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/responses/connect-responses-fields-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-fields-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1684235c74c45abca4100c86c861ff1cdc4d93de1c2ed90462058b02456cc743
products:
  - Revenue Cloud
---

# Fields Response

Output representation of the details of the optional fields on the usage-based selling-related objects.

## JSON Example


```nolang
  "fields": {
    "MyCustomDate__c": {
      "displayValue": "2024-09-24",
      "value": "2024-09-24T17:46:30.662Z"
    },
    "MyCustomNumber__c": {
      "displayValue": "20.0",
      "value": 20
    }
  }
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`display​Value`|String|Display value of a field.|Big, 63.0|63.0|
|`value`|Object|Value of a field in its original data form.|Big, 63.0|63.0|

