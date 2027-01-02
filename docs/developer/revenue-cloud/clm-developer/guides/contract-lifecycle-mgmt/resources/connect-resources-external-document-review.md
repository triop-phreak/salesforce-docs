---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b649980f899c1c6374aaa922b21dfabee8967a279515fcf6787501dcf8c8ebf4
title: External Document Review (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/resources/connect-resources-external-document-review.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-external-document-review.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6bf95aaa32ecd161a008aac160e117aa381260d4168e841e25b36d9265058ef
products:
  - Salesforce Contracts
---

# External Document Review (GET)

Retrieve external document for review using latest contract document version.

## Resource


```nolang
/connect/clm/cc/external-document
```

## Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/connect/clm/cc/external-document?contractDocumentVersion=11nxx000001hOozAAE
```

## Available Version

61.0

## HTTP Methods

GET

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`contract​Document​VersionId`|String|Record ID for the contract document version.|Required|61.0|

## Response Body for GET

[External Document Review CC](https://developer.salesforce.com/docs/revenue/clm-developer/responses/connect-responses-external-document-review-c-c.md)

