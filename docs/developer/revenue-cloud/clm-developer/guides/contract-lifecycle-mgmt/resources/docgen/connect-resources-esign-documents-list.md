---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5a88d287da7511a3d99e1064e96c2bdda5f6c46d2a9ea7560c0b43f30e45c4e
title: E-signature Document List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/resources/docgen/connect-resources-esign-documents-list.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-esign-documents-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5937b6859ee5cf7b6bea7e882a0c1bf49bf5d9ddb35c9fb0c3ee70e0c9628773
products:
  - Salesforce Contracts
---

# E-signature Document List

View a list of documents sent for e-signature.

## Resource


```nolang
/connect/e-sign/documents
```

## Available Version

56.0

## HTTP Methods

GET

## Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v56.0/connect/e-sign/documents?sourceObjectId=<sourceObjectId>&documentSelector=<customClassName>
```

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`documentSelector`|String|Specifies which class is executed. Use this when you want to define a custom class other than the default class or the one already defined for DocuSignDocumentSelector.|Optional|56.0|
|`sourceObjectId`|String|Record ID of the object.|Required|56.0|

## Response Body for GET

[Document List Response](https://developer.salesforce.com/docs/revenue/responses/connect-responses-document-list-respons.md)

