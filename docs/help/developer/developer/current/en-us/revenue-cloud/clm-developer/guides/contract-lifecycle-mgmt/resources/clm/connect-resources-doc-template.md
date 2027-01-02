---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6cceb44c9500b96c0f1cf83e01f40a84a228b6ebeaac24083532795d8db641e
title: Document Template
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/resources/clm/connect-resources-doc-template.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-doc-template.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc5e076decf8f0cff5ccf3e92783f000578245fc530fccd0d13cb32a04712272
products:
  - Salesforce Contracts
---

# Document Template

Get the list of configured templates for a usage type.

## Resource


```nolang
/connect/clm/document-template
```

## Available Version

56.0

## HTTP Methods

GET

## Example for GET


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v56.0/connect/clm/document-template?usageType=<usageType>&isActive=<true/false>&type=<>
```

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`contractId`|String|ID of the contract document.|Optional|55.0|
|`isActive`|Boolean|Status of the template.|Required|55.0|
|`type`|String|Format of the contract document. For example, `MicrosoftWord`.|Required|55.0|
|`usageType`|String|Usage type. For example, `Contract_Life_Cycle_Management`.|Required|55.0|

## Response Body for GET

[Template List Representation](https://developer.salesforce.com/docs/revenue/responses/connect-responses-template-list.md)

