---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c7c50b83baa07321156d1d55095a3173b12943a90b737f5e628c2db9049a7054
title: PersnlBatchDcsnPersnlPoint
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-persnlbatchdcsnpersnlpoint.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-persnlbatchdcsnpersnlpoint.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 49696bc801cd4e71312b0d956e64f5bf839aadc87ecee5a5b96a235d2b40b141
products:
  - Salesforce Platform
---
# PersnlBatchDcsnPersnlPoint

## Version

Introduced in API version 64.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`

## Fields

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The name of the Personalization Batch Decision to Personalization Point.

### PersnlBatchDcsnPersnlPointDefId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** PersnlBatchDcsnPersnlPointDef
- **Relationship type:** relationship
- **Refers to:** PersnlBatchDcsnPersnlPointDef

### PersnlBatchDecisionId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** PersnlBatchDecision
- **Relationship type:** masterdetail
- **Refers to:** [PersnlBatchDecision](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-persnlbatchdecision.html)

### PersonalizationPointId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** PersonalizationPoint
- **Relationship type:** relationship
- **Refers to:** [PersonalizationPoint](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-personalizationpoint.html)

