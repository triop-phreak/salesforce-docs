---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e0641b1a4a45e3a690c4eff6e216d840ecd8ba7291a38ae2b31ac41f205abda
title: Contract Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/requests/connect-requests-contract-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-requests-contract-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd8d89bed941221ca304347d525fd6e0ebd340ecb0ada13ee827e5e4591fc8cc
products:
  - Salesforce Contracts
---

# Contract Input

Input to create and update contract.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`isAutoDocgenRequired`|Boolean|Specifies whether automatic document generation is required or not.|Required|56.0|
|`recordTypeName`|String|Contract record type name.|Optional|56.0|
|`sourceObjectId`|String|Source record ID.|Required|56.0|
|`templateName`|String|Document template name for document generation.|Optional|56.0|

## JSON Example for Creating and Updating Contract


```nolang

{
"sourceObjectId" : "006xx000001a4KaAAI",
"templateName" : "Value1",
"isAutoDocgenRequired" :true/false
}
```

