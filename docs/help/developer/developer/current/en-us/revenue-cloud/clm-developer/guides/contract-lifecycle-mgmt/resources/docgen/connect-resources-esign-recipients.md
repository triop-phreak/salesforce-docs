---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b2897ed898e6b09851c8f653e17807ea618c4a47d76b949e2fab56c24e018e6
title: E-signature Recipients
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/resources/docgen/connect-resources-esign-recipients.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-esign-recipients.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f314cbbdc19b93b3d44bbb22f3ac6a08fa3f2007a0c24a53c4899807bca5f10
products:
  - Salesforce Contracts
---

# E-signature Recipients

Get list of e-signature recipients.

## Resource


```nolang
/connect/e-sign/recipients
```

## Available Version

56.0

## HTTP Methods

GET

## Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v56.0/connect/e-sign/recipients?sourceObjectId=<sourceObjectId>&recipientSelector=<recipientCustomClassName>
```

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`recipientSelector`|String|Create a list of recipients that receive the DocuSign envelope for signing or viewing for a custom object.|Optional|56.0|
|`sourceObjectId`|String|Object Id of the document.|Optional|56.0|

## Response Body for GET

[Recipient List Response](https://developer.salesforce.com/docs/revenue/responses/connect-responses-recipient-list-respons.md)

