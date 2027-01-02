---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f8dc1e91bdb34b04c51ca4f5d84c74b0221be179c6406d352d99fce74080e5aa
title: ScoreIntelligence
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-scoreintelligence.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-scoreintelligence.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dad8c940cb6896fe5e3c6b3441c1023bca655249fdf7032f4643235d9062c442
products:
  - Salesforce Platform
---
# ScoreIntelligence

For internal use only.

## Version

Introduced in API version 39.0.

## Supported Calls

`create()`, `describeSObjects()`, `retrieve()`, `update()`, `upsert()`

## Fields

### BaseId

- **Type:** reference
- **Properties:** Create, Defaulted on create, Filter, Group, idLookup, Sort
- **Relationship name:** Base
- **Relationship type:** relationship
- **Refers to:** [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html)

### ExtractionTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update

### Insights

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update

### LastModifiedTimeOnRecord

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update

### Score

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### SegmentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 52.0
- **Relationship name:** Segment
- **Relationship type:** relationship
- **Refers to:** [MLPredictionDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-mlpredictiondefinition.html)

