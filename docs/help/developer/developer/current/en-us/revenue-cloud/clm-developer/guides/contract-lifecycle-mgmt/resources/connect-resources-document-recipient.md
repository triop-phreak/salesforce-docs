---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b66ba0902c62dcc28d590286313cae34b1b2c336ac86f34f1b644722f22e7f39
title: Document Recipient (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/resources/connect-resources-document-recipient.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-document-recipient.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 613618f7c268596854a404e30e3ebe7c0a95df7bb16f3b9b945cd30164535450
products:
  - Salesforce Contracts
---

# Document Recipient (GET)

Fetch recipient status for contract document versions to monitor e-signature progress and identify decline reasons.

## Resource


```nolang
/connect/clm/cc/documentRecipient
```

## Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/connect/clm/cc/documentRecipient?contractDocumentVersion=11nxx000001hOozAAE
```

## Available Version

61.0

## HTTP Methods

GET

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`contract​Document​VersionId`|String|Record ID of the contract document version.|Required|61.0|

## Response Body for GET

[Document Recipient Status](https://developer.salesforce.com/docs/revenue/clm-developer/responses/connect-responses-document-recipient-status-c-c.md)

