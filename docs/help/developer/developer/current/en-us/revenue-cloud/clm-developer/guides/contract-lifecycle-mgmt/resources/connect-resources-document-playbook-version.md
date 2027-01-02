---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb02f9c49c63623756f8a6afde76f910c68063586f781f63ca89306ff7eb4f16
title: Document Playbook Version (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/resources/connect-resources-document-playbook-version.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-document-playbook-version.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 823f312d419815eeabfddaeb9b157cfff949712a9f53b3b3e4f202ea525ebf92
products:
  - Salesforce Contracts
---

# Document Playbook Version (POST)

Create a playbook version and link it to a content document.

This resource validates the input, creates a `DocumentPlaybookVersion` record for the specified playbook, and creates a `ContentDocumentLink` record that links the new playbook version to the specified content document.

## Special Access Rules

Playbook must be enabled in your org, and you must have the Playbook Designer permission.

## Resource


```nolang
/connect/document-playbook/document-playbook-version
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/connect/document-playbook/document-playbook-version
```

## Available Version

68.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


```nolang

{
  "playbookId" : "0RDxx0000004C92GAE",
  "description" : "Initial version of the contract playbook",
  "contentDocumentId" : "069xx0000004C92GAE"
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`contentDocument​Id`|String|ID of the content document.|Required|68.0|
|`description`|String|Description of the playbook version.|Optional|68.0|
|`playbookId`|String|ID of the playbook.|Required|68.0|

## Response Body for POST

[Playbook Version Details](https://developer.salesforce.com/docs/revenue/clm-developer/responses/connect-responses-playbook-version-details.md)

