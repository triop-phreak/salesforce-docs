---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d7c63b332ac13d12bf60308b0720636fff9071aef4fb562a5acc283836cebbdf
title: Document Playbook Contents (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/resources/connect-resources-document-playbook-contents.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-document-playbook-contents.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb2bafa862793664178f71ae050011e5361515406939331105fdc8ace477e007
products:
  - Salesforce Contracts
---

# Document Playbook Contents (GET)

Get the playbook content chunks that match a user query by using vector similarity search.

This resource identifies the playbook mapping and the active playbook version for the specified record, runs a vector similarity search over the playbook content with the query text, and returns the matching content chunks with their metadata. To search against a specific playbook version and bypass the mapping and active-version lookup, pass `documentPlaybookVersionId`.

## Special Access Rules

Playbook must be enabled in your org, and you must have access to at least one playbook.

## Resource


```nolang
/connect/document-playbook/document-playbook-contents
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/connect/document-playbook/document-playbook-contents?recordId=800xx0000004C92GAE&userQueryString=termination+notice+period&chunkLimit=10
```

## Available Version

68.0

## HTTP Methods

GET

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`recordId`|String|Entity ID of the object.|Required|68.0|
|`user​QueryString`|String|Text from the document to query against the playbook chunks.|Required|68.0|
|`chunkLimit`|Integer|Total number of matching chunks to fetch. The default value is 10. The maximum value is 100.|Optional|68.0|
|`documentPlaybook​VersionId`|String|ID of a specific `DocumentPlaybookVersion` to use for the search. When provided, the record-type, assignment, and active-version lookup chain is skipped and the search runs against this version directly.|Optional|68.0|

## Response Body for GET

[Playbook Contents](https://developer.salesforce.com/docs/revenue/clm-developer/responses/connect-responses-playbook-contents-output.md)

