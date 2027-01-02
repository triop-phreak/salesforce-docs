---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 84ce73bbc9bc7a7ae9f897c700353165a9a82a11bed4af42721000a0115e2f4f
title: Document Generation Process
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/resources/clm/connect-resources-doc-generation-process.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-doc-generation-process.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a253c39c4d497a602c930e218531d1d853627b81fb0a0fb09c9dbcc0e4d76411
products:
  - Salesforce Contracts
---

# Document Generation Process

Get the status of document generation process for a given contract document version ID.

## Resource


```nolang
/connect/clm/document-generation-process/status
```

## Available Version

56.0

## HTTP Methods

GET

## Example for GET


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v56.0/connect/clm/document-generation-process/status?contractDocumentVersionId=<contractDocumentVersionId>
```

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`contractDocument​VersionId`|String|ID of the contract document version.|Required|56.0|

## Response Body for GET

[Document Generation ​Process Status Representation](https://developer.salesforce.com/docs/revenue/responses/connect-responses-document-generation-process-status.md)

