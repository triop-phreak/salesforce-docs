---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ee02f6cecde7bb3059f35a12171c5c7fc9a00a8e00a78667ea1a6f254722c5b1
title: OpportunityBusinessInsight
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-opportunitybusinessinsight.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitybusinessinsight.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79a44824b81d484235a32b453d985b87f030c11f86bc2a7934aa3396db0d9bde
products:
  - Salesforce Platform
---
# OpportunityBusinessInsight

## Version

Introduced in API version 68.0.

## Supported Calls

`delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`

## Fields

### BusinessInsightTypeId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** BusinessInsightType
- **Relationship type:** relationship
- **Refers to:** [BusinessInsightType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-businessinsighttype.html)

### DealSignal

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort

### ExpirationDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort

### InsightDetail

- **Type:** textarea
- **Properties:** Filter, Nillable, Sort

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Opportunity Business Insight.

### OpportunityId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** Opportunity
- **Relationship type:** masterdetail
- **Refers to:** [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html)

### SemanticValue

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort

### Title

- **Type:** string
- **Properties:** Filter, Group, Sort

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [OpportunityBusinessInsightHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

