---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: edc5ad42484e596388bf6c39c11883aef4153aad583c124446d3ef2f20b46f35
title: Document Generation Process Status
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/responses/connect-responses-document-generation-process-status.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-document-generation-process-status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 002c6a74288e14e775479272ff1306a68bc4cf231229eb0fa3802adcaaa0d7e4
products:
  - Salesforce Contracts
---

# Document Generation Process Status

Status of the document generation process.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`contentDocuments`|[Document Response[]](connect-responses-content-document.md)|List of generated content document details related to the contract document version.|Big, 56.0|56.0|
|`contractDocument​VersionId`|String|ID of the contract document version.|Small, 56.0|56.0|
|`documentGeneration​ProcessId`|String|ID of the document generation process.|Small, 56.0|56.0|
|`name`|String|Name of the contract document.|Small, 56.0|56.0|
|`responseText`|String|Response text.|Small, 56.0|56.0|
|`status`|String|Status of the document generation process.|Small, 56.0|56.0|

