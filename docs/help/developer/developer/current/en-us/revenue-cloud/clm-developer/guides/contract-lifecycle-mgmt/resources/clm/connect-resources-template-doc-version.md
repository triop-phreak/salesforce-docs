---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6850da7e061b949c33b7bcadc53f4dc38e0eaad1168724c9ec9c6866734bff17
title: Contract Document Version Template
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/resources/clm/connect-resources-template-doc-version.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-template-doc-version.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e47d452296769d2fb7f4698c77d38f2ee328ac8b9165b900530e05089774eb53
products:
  - Salesforce Contracts
---

# Contract Document Version Template

Change the template in a contract document version.

## Resource


```nolang
/connect/clm/contract-document-version/$CONTRACT_DOCUMENT_VERSION_ID
```

## Available Version

56.0

## HTTP Methods

PATCH

## Example for PATCH


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v56.0/connect/clm/contract-document-version/${contractDocumentVersionId}
```

## Request Body for PATCH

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

## Response Body for PATCH

[Document Generate Representation](https://developer.salesforce.com/docs/revenue/responses/connect-responses-document-generate.md)

