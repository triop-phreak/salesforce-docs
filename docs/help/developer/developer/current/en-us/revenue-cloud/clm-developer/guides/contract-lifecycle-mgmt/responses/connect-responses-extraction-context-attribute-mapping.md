---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54ed2fac015a5f9d552a09b3667ca9cf20dd98b953cb54270fc02837ce271e9e
title: Extraction Context Attribute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/responses/connect-responses-extraction-context-attribute-mapping.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-extraction-context-attribute-mapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d61f675ea7685f974a8b14ba73effe787615bef02ea1279b8c711f9e2e89dfd
products:
  - Salesforce Contracts
---

# Extraction Context Attribute

Output representation of extraction context attribute mapping.

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`attribute​Id`|String|ID of the extraction context attribute.|Small, 61.0|61.0|
|`attribute​Name`|String|Name of the extraction context attribute.|Small, 61.0|61.0|
|`description`|String|Description of the extraction attribute mapping.|Small, 61.0|61.0|
|`isCustom`|Boolean|Indicates whether the attribute is a custom field (`true`) or not `false`.|Small, 61.0|61.0|
|`target​ObjectField`|String|Target object field mapped to the attribute.|Small, 61.0|61.0|

## Sample Response


```nolang
{
  "contextAttributeMapping": [
    {
      "attributeName": "ContractName",
      "attributeId": "11nxx000001hOozAAE",
      "targetObjectField": "Contract",
      "description": "extract startDate from the document",
      "isCustom": false
    },
    {
      "attributeName": "ContractCustomField",
      "attributeId": "11nxx000001hOozAAE",
      "targetObjectField": "Contract",
      "description": "extract startDate from the document",
      "isCustom": true
    },
    {
      "attributeName": "Description",
      "attributeId": "11nxx000001hOozAAE",
      "targetObjectField": "Contract",
      "description": "extract startDate from the document",
      "isCustom": false
    }
  ]
}
```

