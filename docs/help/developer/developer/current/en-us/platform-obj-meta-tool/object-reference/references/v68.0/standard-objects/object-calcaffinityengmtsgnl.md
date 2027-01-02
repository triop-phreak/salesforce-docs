---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f0e1146bb83b0eefbed4b24c8b762338efb9ec0e45ac9e269a870672ab27aa83
title: CalcAffinityEngmtSgnl
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-calcaffinityengmtsgnl.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-calcaffinityengmtsgnl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab6b8cdec6a2804dde0b249c0bb31c91bc9aeffd91e53faa563cd33f0b33d5a6
products:
  - Salesforce Platform
---
# CalcAffinityEngmtSgnl

## Version

Introduced in API version 65.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`

## Fields

### CalcAffinityEngmtSgnlDefId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** CalcAffinityEngmtSgnlDef
- **Relationship type:** relationship
- **Refers to:** CalcAffinityEngmtSgnlDef

### CalculatedAffinityId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** CalculatedAffinity
- **Relationship type:** masterdetail
- **Refers to:** [CalculatedAffinity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-calculatedaffinity.html)

### EngagementSignalId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** EngagementSignal
- **Relationship type:** relationship
- **Refers to:** [EngagementSignal](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-engagementsignal.html)

### EngagementSignalImpact

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

### EngagementSignalStrength

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

