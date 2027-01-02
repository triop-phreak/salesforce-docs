---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be3d63e833a3767303070559ef04bdd28abbc6674bc0c1432b5488cff738bd3a
title: DevopsQualityGateRuleResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-devopsqualitygateruleresult.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsqualitygateruleresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e07dc10d1378ad55148ec80098d39b3e13be51fd41c6b28af3d7b368d1c448ac
products:
  - Salesforce Platform
---

# DevopsQualityGateRuleResult

Stores the outcome of an individual quality gate rule evaluation performed during a quality gate assessment. It records the execution status of a specific quality gate rule and associates the result with the overall quality gate evaluation, enabling detailed tracking, monitoring, and reporting of quality gate compliance within the DevOps process.

## Version

Introduced in API version 67.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DevopsQualityGateResultId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** References the quality gate result associated with this rule result record.
- **Relationship name:** DevopsQualityGateResult
- **Relationship type:** relationship
- **Refers to:** [DevopsQualityGateResult](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsqualitygateresult.html)

### DevopsQualityGateRuleId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** References the quality gate rule evaluated for this result record.
- **Relationship name:** DevopsQualityGateRule
- **Relationship type:** masterdetail
- **Refers to:** [DevopsQualityGateRule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsqualitygaterule.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** System-generated unique identifier for the quality gate rule result record.

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Indicates the outcome of the quality gate rule evaluation.

The default value is `Passed`.
- **Possible values:**
  - **Error** — Error
  - **Failed** — Failed
  - **InProgress** — InProgress
  - **Passed** — Passed (default)
- **Default value:** Passed

