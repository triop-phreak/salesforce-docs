---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 39eef0253090f18fe981a4de46dcd825776ca2f1a5a67a6e1955a7bfe66aa65e
title: DataDetPlcyMdatScanCrit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-datadetplcymdatscancrit.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datadetplcymdatscancrit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 468cd33b632f18d0254bb42ade51fed8e7d7b04f74e13dd0265740d8bb61d20f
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

