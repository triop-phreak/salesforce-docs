---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d5dd980d1200b8585e1437fa3b2fceebf05a72ec3c2634c51a54be96bba9ec06
title: Contracts (PATCH, POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/resources/clm/connect-resources-contracts.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-contracts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1be7c552f4a9a381f2c91dcc686d0480b56303afac15b8dcff34cf21b57d0a1
products:
  - Salesforce Contracts
---

# Contracts (PATCH, POST)

Update and create contracts using the object ID.

## Resource


```nolang
/connect/clm/contract
```

## Available Version

56.0

## HTTP Methods

PATCH, POST

## Example for PATCH


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v56.0/connect/clm/contract
```

## Example for POST


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v56.0/connect/clm/contract
```

## Request Body

**JSON Example for Creating and Updating Contract**


```nolang

{
"sourceObjectId" : "006xx000001a4KaAAI",
"templateName" : "Value1",
"isAutoDocgenRequired" :true/false
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`isAutoDocgenRequired`|Boolean|Specifies whether automatic document generation is required or not.|Required|56.0|
|`recordTypeName`|String|Contract record type name.|Optional|56.0|
|`sourceObjectId`|String|Source record ID.|Required|56.0|
|`templateName`|String|Document template name for document generation.|Optional|56.0|

## Response Body

[Contract Output Response Representation](https://developer.salesforce.com/docs/revenue/responses/connect-responses-contract-output-response.md)

