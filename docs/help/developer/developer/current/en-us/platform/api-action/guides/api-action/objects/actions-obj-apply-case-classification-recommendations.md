---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e97f85beb2ac170066e7d2be82aa633576113c585cac4a3bd6348c75c4f9a371
title: Apply Case Classification Recommendations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-apply-case-classification-recommendations.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-apply-case-classification-recommendations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c685ba52372821521bcb2febd0040fc0ca7ac5eba039eb8486aa46a4973d3b56
products:
  - Salesforce Platform
---

# Apply Case Classification Recommendations

Recommends values for fields on a given case record. Requires an active Einstein Case Classification model.

These actions are available in API version 55.0 and later.

## Supported REST HTTP Methods

**URI:** Get a case SObject with recommended values for fields: `/services/data/vXX.X/actions/standard/applyCaseClassificationRecommendations`

**Formats:** JSON, XML

**HTTP Methods:** GET, HEAD, POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`caseId`|ID|Required. The ID of a case.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`caseSObject`|SObject|A case SObject with recommendations applied.|

