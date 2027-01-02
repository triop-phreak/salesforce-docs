---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a9211f9b3054ed9b19435eca36ed24e7372dadf0972267761ee836c313d54cd
title: PersnlBatchDcsnKeyField
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-persnlbatchdcsnkeyfield.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-persnlbatchdcsnkeyfield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ff9816e3a0bedb2d02bbfc21aff93163117237d4657f4a91c430f488e301fc2
products:
  - Salesforce Platform
---
# PersnlBatchDcsnKeyField

## Version

Introduced in API version 64.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`

## Fields

### ContentObjectFieldId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** ContentObjectField
- **Relationship type:** relationship
- **Refers to:** MktDataModelField

### FieldType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The name of the Personalization Batch Decision Key Field.

### PersnlBatchDcsnKeyFieldDefId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** PersnlBatchDcsnKeyFieldDef
- **Relationship type:** relationship
- **Refers to:** PersnlBatchDcsnKeyFieldDef

### PersnlBatchDecisionId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** PersnlBatchDecision
- **Relationship type:** masterdetail
- **Refers to:** [PersnlBatchDecision](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-persnlbatchdecision.html)

