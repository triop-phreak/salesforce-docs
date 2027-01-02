---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 684a41267efdbf9280e61decc2323bc50e420af5fb75c383791671d04c3d668a
title: Details of Contract Document Versions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/resources/clm/connect-resources-details-doc-version.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-details-doc-version.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c8fa64365467adf0979b2000e8ff8eaab8e9bed885d2f6284ced8c6556f94cf2
products:
  - Salesforce Contracts
---

# Details of Contract Document Versions

Get and create contract document versions.

## Resource


```nolang
/connect/clm/contract/$CONTRACT_ID/contract-document-version
```

## Available Version

56.0

## HTTP Methods

GET, POST

## Example for GET


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v56.0/connect/clm/contract/${contractId}/contract-document-version
```


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v56.0/connect/clm/contract/${contractId}/contract-document-version?contractDocumentVersionId=${contractDocumentVersionId}
```

## Example for POST


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v56.0/connect/clm/contract/{contractId}/contract-document-version
```

## Response Body for GET

[Contract Document Versions List Representation](https://developer.salesforce.com/docs/revenue/responses/connect-responses-contract-document-versions-list.md)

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

[Document Generate Representation](https://developer.salesforce.com/docs/revenue/responses/connect-responses-document-generate.md)

