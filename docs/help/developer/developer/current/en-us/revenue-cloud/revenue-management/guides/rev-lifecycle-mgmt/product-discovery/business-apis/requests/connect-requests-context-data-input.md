---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c683932e7c1d988576cfcb8ce9bcc4e51db10f8d38dbedfb3da6a591d2724c48
title: Context Data Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/business-apis/requests/connect-requests-context-data-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-context-data-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad35894ccab4cabf1940ce7138d504b34f5163e0be1a89efd30d771ffb2145c6
products:
  - Revenue Cloud
---

# Context Data Input

Input representation of the context data.

## JSON Example


```nolang

"additionalContextData":[
  {
  "nodeName": "Contract",
  "nodeData": {
    "id": "xxxxx231",
    "name": "Contract1"
    
  }
},
{
  "nodeName": "Lead",
  "nodeData": {
    "id": "lllllll31",
    "name": "Lead1"
    
  }
}]
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`nodeData`|Map\<String, Object>|Details of the node.|Optional|60.0|
|`nodeName`|String|Name of the node.|Optional|60.0|

