---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 106e584284de2664f3c5188c6413d971531a4bd22202994bd1361e22658b0990
title: DataDetPlcyMdatScanCrit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-datadetplcymdatscancrit.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datadetplcymdatscancrit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 515a52e928797821ba756de29b9de1db1d588fc0a36c1ab4044a0088dd1b0319
products:
  - Salesforce Platform
---
# DataDetPlcyMdatScanCrit

Represents inclusion and exclusion criteria that filter what DataDetect scan policy object fields are to be scanned based on metadata tags.

## Version

Introduced in API version 64.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Criteria

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Defines category of inclusion or exclusion criteria applied to fields during scan policy creation.
- **Possible values:**
  - **ComplianceCategory** — ComplianceCategory — Compliance acts, definitions, or regulations related to the field's data.
  - **DataSensitivity** — DataSensitivity — Level of data sensitivity related to the field's data.
  - **FieldUsage** — FieldUsage — Data planned for deprecation, or intended to be hidden, related to the active and visible field's data.

### DataDetectPolicyId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the policy associated with the data search expression.

This field is a relationship field.
- **Relationship name:** DataDetectPolicy
- **Relationship type:** masterdetail
- **Refers to:** [DataDetectPolicy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datadetectpolicy.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Name of the criteria.

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Defines what criteria, `inclusion` or `exclusion`, is applied to a field in the policy scan object.

### Value

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Value of the criteria applied to filters.

