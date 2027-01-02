---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20f76416bdb36447a0c35374d6a48ae0b8e56f2919167badb7ce68a513950c24
title: Document Clause Fields
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/resources/clause-library/connect-resources-document-clause-fields.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-document-clause-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f37a915d2f27fcd10ff6f118c2cb8693d5a25dacb8a76aa29b9008770c09973d
products:
  - Salesforce Contracts
---

# Document Clause Fields

Get distinct document clause values for a given fieldName parameter.

## Resource


```nolang
/connect/clause-library/document-clauses/fields
```

## Example URI


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/68.0/connect/clause-library/document-clauses/fields?clauseSetId={id}
```

## Available Version

57.0

## HTTP Methods

GET

## Query Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`clauseSetId`|String|The ID of the document clause set.|Required|57.0|
|`fieldName`|String|Specifies language and name. Value is case-sensitive. Possible values are `Language` or `Name`.|Required|57.0|
|`language`|String|The language for the `clauseSetId` parameter.|Required|57.0|
|`name`|String|The name for the `clauseSetId` parameter.|Required|57.0|
|`status`|String|Displays records based on the status.|Required|57.0|

## Response Body for GET

[Document Clause Fields Response](https://developer.salesforce.com/docs/revenue/responses/connect-responses-document-clause-fields-respons.md)

