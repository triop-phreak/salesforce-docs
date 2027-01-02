---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9f19cd7fde5185e59e9a4c8170f02debe4548f8d86e1c4c8c35fd50b678e759
title: LifeSciMktProdtRela
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-lifescimktprodtrela.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-lifescimktprodtrela.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce39e9a3894cb4750346960c3333d4ac9713329e36960bf01291e99937c70d27
products:
  - Life Sciences
---

# LifeSciMktProdtRela

Represents a combination of Life Science Marketable Products sold as a treatment package. Includes the treatment plan's version history and inherits the market and country rules from the primary product for each associated component. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### EffectiveEndDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date after which the product combination is no longer valid for selection.

### EffectiveStartDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date from which the product combination becomes valid for selection.

### IsActive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the combination is available for selection.

### IsAutoInsertOnVisit

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the related product is automatically included whenever the primary group product is selected during a visit.

### IsRequired

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the product is required for the selected combination.

### LifeSciMarketableProdtId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The primary marketable product associated with the combination.

  This field is a relationship field.

- **Relationship Name**: LifeSciMarketableProdt
- **Refers To**: LifeSciMarketableProduct

### Name

- **Type**: string
- **Properties**: Defaulted on create, Filter, idLookup, Sort
- **Description**: An auto-generated number assigned to the product combination record.

### RelaLifeSciMarketableProdtId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The related marketable product associated with the combination.

  This field is a relationship field.

- **Relationship Name**: RelaLifeSciMarketableProdt
- **Refers To**: LifeSciMarketableProduct

### RelationshipType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the relationship type between the primary and related products in the combination.
- **Possible values**:

  

### SortOrder

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The sequence in which the product appears when the combination is selected.
