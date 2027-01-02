---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8c10899e92abbaf8c34541d21380862649e7fedc1bdddc6c976c84898e8e7ca
title: TopInsight
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-topinsight.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-topinsight.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9509813de635a0a830adacc8b85ff8f1b05b478a6fab8bfeee65b35e428833b1
products:
  - Salesforce Platform
---
# TopInsight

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
- **Refers to:** [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html)

### BaseKeyPrefix

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort

### OpportunityInsightId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Update
- **Introduced:** API version 43.0
- **Relationship name:** OpportunityInsight
- **Relationship type:** relationship
- **Refers to:** [OpportunityInsight](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunityinsight.html)

### OpportunityInsightTrendType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 43.0

### Score

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### Title

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update

### TrendType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

