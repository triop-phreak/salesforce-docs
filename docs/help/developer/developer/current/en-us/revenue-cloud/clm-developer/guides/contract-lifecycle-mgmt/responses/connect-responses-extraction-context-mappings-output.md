---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e94f2f52db4b25a36093b60158325175f9d09de9958b97dd90d60e69d955fdca
title: Extraction Context Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/responses/connect-responses-extraction-context-mappings-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-extraction-context-mappings-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5127554f2e5d06aa6cac2e7ba57f1e13d0597051a3c6d380960117848a67e8f7
products:
  - Salesforce Contracts
---

# Extraction Context Mappings

Output Representation to create and update extraction context mapping.

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`id`|String|ID of the created mapping.|Small, 61.0|61.0|
|`isSuccess`|Boolean|Indicates whether the mapping creation was successful (`true`) or not (`false`).|Small, 61.0|61.0|
|`message`|String|Details of any error or warning messages.|Small, 61.0|61.0|

## Sample Response


```nolang
{
  "id": "map123",
  "isSuccess": true,
  "message": ""
}
```

