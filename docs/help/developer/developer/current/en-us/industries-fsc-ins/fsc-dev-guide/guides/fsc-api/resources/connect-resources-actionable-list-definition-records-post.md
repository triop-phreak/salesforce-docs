---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76fe2ecb5ae09019e0d9b3355dbd5a22bdb7249abd59b46c9a048a2170680a49
title: Actionable List Definition Records (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-actionable-list-definition-records-post.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-actionable-list-definition-records-post.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 24c33b7c4dc2673953bbf21644da783e0cc696f8546a736b532e5a5e7a36f305
products:
  - Financial Services
---

# Actionable List Definition Records (POST)

Get records and column metadata for an actionable list definition. Use filters, sorting, and pagination to refine the results.

## Resource


```nolang
/connect/actionable-list-definitions/ACTIONABLE_LIST_DEFINITION_ID/records
```

## Available Version

68.0

## HTTP Methods

POST

## URI Parameters

|Parameter Name|Type|Description|Required|
|--------------|----|-----------|--------|
|`actionableListDefinitionId`|String|ID of the actionable list definition whose records you want to get.|Required|

## Request Body for POST


[Actionable List Definitions Records Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/requests/connect-requests-actionable-list-definitions-records-input.md)

## Response Body for POST

[Actionable List Definitions Records](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-actionable-list-definitions-records.md)

