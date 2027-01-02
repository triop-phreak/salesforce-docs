---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a20826534a2d0fc7b41699b4d486214094463c72ab6df9d8e29137dc084de77a
title: Check Out Contract Document Version
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/resources/clm/connect-resources-checkout-doc-version.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-checkout-doc-version.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d875bd43c1bd2d430190f5ebb121170fea8b62d2a82f3d6ac1ca03fde008c26
products:
  - Salesforce Contracts
---

# Check Out Contract Document Version

Check out a contract document version for modification.

## Resource


```nolang
/connect/clm/contract-document-version/$CONTRACT_DOCUMENT_VERSION_ID/checkout
```

## Available Version

56.0

## HTTP Methods

POST

## Example for POST


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/connect/clm/contract-document-version/$0qtXXXXXXX/checkout
```

## Request Body for POST

**JSON Example**


```nolang

{
  "templateId": "2dtxx000000004rAAA",
  "isExternalReviewImport": false,
  "externalReviewType": "OnlineMicrosoft365"
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`external​Review​Type`|String|Type of external review. Possible values are `OnlineMicrosoft365` or `OfflineMicrosoftWord`.|Optional|60.0|
|`isExternal​Review​Import`|Boolean|Indicates whether the checkout is for an external review import (`true`) or not (`false`).|Optional|59.0|
|`pdf​Document​Id`|String|ID for Contract PDF document.|Optional|56.0|
|`templateId`|String|Template ID with key prefix 2dt used to generate document.|Required|56.0|
|`word​Document​Id`|String|ID for Contract word document.|Optional|56.0|

## Response Body for POST

[Document Generate](https://developer.salesforce.com/docs/revenue/responses/connect-responses-document-generate.md)

