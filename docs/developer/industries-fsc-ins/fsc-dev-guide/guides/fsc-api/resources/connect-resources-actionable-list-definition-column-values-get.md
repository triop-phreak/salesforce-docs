---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 996362e3fb2b12014f620129dc55fbcc8ede15878fcc2665de97f3409123d814
title: Actionable List Definition Column Values (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-actionable-list-definition-column-values-get.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-actionable-list-definition-column-values-get.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c8e821c0207bcc61ad7defbecae5d38bebab333961e5ec05b4b4c5e5f1b3d88
products:
  - Financial Services
---

# Actionable List Definition Column Values (GET)

Get distinct values for a type-ahead-enabled source column on an actionable list definition. Use the values to render a multi-select picklist in the filter panel.

## Resource


```nolang
/connect/actionable-list-definitions/ACTIONABLE_LIST_DEFINITION_ID/column-values/COLUMN_IDENTIFIER
```

## Available Version

68.0

## HTTP Methods

GET

## URI Parameters

|Parameter Name|Type|Description|Required|
|--------------|----|-----------|--------|
|`actionableListDefinitionId`|String|ID of the actionable list definition that owns the source column.|Required|
|`columnIdentifier`|String|API name or ID of the source column to fetch distinct values from.|Required|

## Response Body for GET

[Actionable List Column Values](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-actionable-list-column-values.md)

