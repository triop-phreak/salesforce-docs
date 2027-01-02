---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1863fcb82f3e01d947e6815f2cc53ce718f2140a196640ff41d37c2657ac63e3
title: DevopsQualityGateRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-devopsqualitygaterule.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsqualitygaterule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f9ef9de985c1f016a0a0d5a4e040257b6aa2df36665ce391b4609c66d4112fd
products:
  - Salesforce Platform
---

# DevopsQualityGateRule

Defines the criteria that must be evaluated as part of a quality gate assessment within the DevOps process. Each rule specifies a validation condition, such as severity, pass percentage, or essential test requirements, along with an optional threshold value. These rules are used to determine whether a quality gate passes or fails before allowing progression through the deployment pipeline.

## Version

Introduced in API version 67.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DevopsQualityGateId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** References the quality gate to which this rule belongs.
- **Relationship name:** DevopsQualityGate
- **Relationship type:** masterdetail
- **Refers to:** [DevopsQualityGate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsqualitygate.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** System-generated unique identifier for the quality gate rule record.

### Rule

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Specifies the rule used to evaluate the quality gate.

The default value is `SEVERITY`.
- **Possible values:**
  - **ESSENTIAL** — ESSENTIAL
  - **PASS_PERCENTAGE** — PASS_PERCENTAGE
  - **SEVERITY** — SEVERITY (default)
- **Default value:** SEVERITY

### Threshold

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Defines the threshold value used when evaluating the quality gate rule.

