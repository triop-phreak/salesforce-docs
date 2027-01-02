---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 14207a70ade7ea8d11e41b6a527b6501123146ab25c93cba61b5e85af71c6af2
title: Envelope Documents Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/requests/connect-requests-envelope-send-documents-reques.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-requests-envelope-send-documents-reques.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bbe1179855a918ab203e3c1ed084d07b64319a2ce09dbee9972ff67856cdf875
products:
  - Salesforce Contracts
---

# Envelope Documents Input

Input to get document details for e-signature.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`documentId`|String|Sequence number of the document in the e-signature envelope. For example, 1, 2, 3, and so on.|Required|56.0|
|`fileExtension`|String|File extension type.|Required|56.0|
|`name`|String|Name of document.|Required|56.0|
|`sourceId`|String|Object ID of the document.|Required|56.0|
|`sourceType`|String|Object type of the document object.|Required|56.0|

