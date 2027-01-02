---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75618d43f43bafa4ca4720af5ba5611d33cea58539f9519644ac8b6bcf5e6852
title: Actionable List Definition (PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-actionable-list-definition-patch.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-actionable-list-definition-patch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f38be579fe0d4c904f674b6cc17a6ecd82b04172531a99e3ee82d1d3fe066c38
products:
  - Financial Services
---

# Actionable List Definition (PATCH)

Partially update an existing actionable list definition. Only the fields in the request body are updated. Omitted fields are unchanged. Array fields represent the desired state.

## Resource


```nolang
/connect/actionable-list-definitions/ACTIONABLE_LIST_DEFINITION_ID
```

## Available Version

68.0

## HTTP Methods

PATCH

## URI Parameters

|Parameter Name|Type|Description|Required|
|--------------|----|-----------|--------|
|`actionableListDefinitionId`|String|ID of the actionable list definition to update.|Required|

## Request Body for PATCH


[Actionable List Definition Update Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/requests/connect-requests-actionable-list-definition-update-input.md)

## Response Body for PATCH

[Actionable List Definition Update](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-actionable-list-definition-update.md)

