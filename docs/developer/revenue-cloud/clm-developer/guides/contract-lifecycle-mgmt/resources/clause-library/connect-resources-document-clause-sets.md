---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb31da29964b535ef75f09564f865e789b24fca1c33eeb34781ec50f92ce29ce
title: Document Clause Sets
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/resources/clause-library/connect-resources-document-clause-sets.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-document-clause-sets.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90d6e8872c428fa8327ab7b28e800069d646c40ad200c1ebbce9f1d1426083e3
products:
  - Salesforce Contracts
---

# Document Clause Sets

Get document clause sets as per specified filters.

## Resource


```nolang
/connect/clause-library/document-clause-sets
```

## Example URI


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/68.0/connect/clause-library/document-clause-sets
```

## Available Version

57.0

## HTTP Methods

GET

## Query Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`category`|String|The comma-separated category values used for filtering.|Required|57.0|
|`defaultLanguage`|String|The comma-separated language values used for filtering.|Required|57.0|
|`name`|String|The name of the clause set used for filtering.|Required|57.0|
|`status`|String|The comma-separated status values used for filtering.|Required|57.0|

## Response Body for GET

[Document Clause Set List Response](https://developer.salesforce.com/docs/revenue/responses/connect-responses-document-clause-set-list-respons.md)

