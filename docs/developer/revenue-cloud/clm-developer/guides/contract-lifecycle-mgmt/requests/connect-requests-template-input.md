---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e1a2f10df0a6111054a66e5928d99039005db422723981221a1c1c113c291835
title: Template Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/requests/connect-requests-template-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-requests-template-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b68965a3a9c7d78eb0e0245fc9a59d8a938cb32a8189d7a750051e08b35bf236
products:
  - Salesforce Contracts
---

# Template Input

Input representation to get contract document related details.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`external​Review​Type`|String|Type of external review. Possible values are `OnlineMicrosoft365` or `OfflineMicrosoftWord`.|Optional|60.0|
|`isExternal​Review​Import`|Boolean|Indicates whether the checkout is for an external review import (`true`) or not (`false`).|Optional|59.0|
|`pdf​Document​Id`|String|ID for Contract PDF document.|Optional|56.0|
|`templateId`|String|Template ID with key prefix 2dt used to generate document.|Required|56.0|
|`word​Document​Id`|String|ID for Contract word document.|Optional|56.0|

## JSON Example


```nolang

{
  "templateId": "2dtxx000000004rAAA",
  "isExternalReviewImport": false,
  "externalReviewType": "OnlineMicrosoft365"
}
```

