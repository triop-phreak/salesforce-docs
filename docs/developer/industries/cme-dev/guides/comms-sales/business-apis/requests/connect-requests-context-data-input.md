---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2fe4cce5e6ed4fbe07a5ec83b07135376ac899a24b9abe06034b233290996ed8
title: Context Data Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/requests/connect-requests-context-data-input.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-requests-context-data-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad35894ccab4cabf1940ce7138d504b34f5163e0be1a89efd30d771ffb2145c6
products:
  - Industry Solutions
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

