---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e1696a9a303d7f0b592129b0289ee5b28ba623570a1a5bfe325cf83e7a6232f
title: Extraction Context Mapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/responses/connect-responses-extraction-context-mapping.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-extraction-context-mapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e03046d2a8a5b9967cfb35ec6be6e8632a050b628b6380b0025f01a1bb42cb06
products:
  - Salesforce Contracts
---

# Extraction Context Mapping

Output representation of mapping details within an extraction context, used to associate extracted data with specific system entities.

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`id`|String|ID of the extraction context mapping.|Small, 61.0|61.0|
|`name`|String|Name of the extraction context mapping.|Small, 61.0|61.0|

## Sample Response


```nolang
{
  "id": "a3k5g000000QyRSAA0",
  "name": "Contract Mapping"
}
```

