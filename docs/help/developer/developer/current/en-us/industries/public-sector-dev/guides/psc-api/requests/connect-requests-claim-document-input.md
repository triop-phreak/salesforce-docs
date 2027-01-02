---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d55725538fab59701c6b938fd874c10c93d6e55eb59b4f316c7d54d524981493
title: Document Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/requests/connect-requests-claim-document-input.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-claim-document-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65625d329a3fce86ba6a81eef8be24d4e0bc5d29bf669c935ad0afbfc5fc59c7
products:
  - Public Sector
---

# Document Input

Use this input to attach a document to a parent record.

## Root XML Tag

`<DocumentInput>`

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`contentDocumentId`|String|The ContentDocument ID.|Required if `document` is provided.|68.0|
|`documentCategoryId`|String|The DocumentChecklistItem document category ID.|Optional|68.0|
|`documentTypeId`|String|The DocumentChecklistItem document type ID.|Optional|68.0|
|`extractedData`|String|The extracted data from DocumentChecklistItem.|Optional|68.0|
|`instruction`|String|The instruction from DocumentChecklistItem.|Optional|68.0|
|`name`|String|The document name.|Optional|68.0|
|`parentRecord`|String|The DocumentChecklistItem parent record ID.|Optional|68.0|
|`shareType`|String|The ContentDocumentLink share type. Valid values are `V`, `I`, and `C`. If no value is provided, the share type defaults to `V`.|Optional|68.0|
|`status`|String|The DocumentChecklistItem status.|Optional|68.0|

