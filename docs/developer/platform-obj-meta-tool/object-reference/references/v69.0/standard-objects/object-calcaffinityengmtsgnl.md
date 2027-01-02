---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 434f898725ce55ce7fd6545b3c824608ad1956ae3cbbaaeed3e4d46c47bad00c
title: CalcAffinityEngmtSgnl
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-calcaffinityengmtsgnl.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-calcaffinityengmtsgnl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ef7abaa4ccf6a155d27360311f4b04d8177797413e8c4be197874f7581d3bcd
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

