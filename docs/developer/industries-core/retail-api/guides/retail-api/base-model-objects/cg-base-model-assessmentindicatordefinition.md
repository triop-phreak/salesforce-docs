---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce1bef96f740fd8a29b9941c06125fcbdc548947e90a2560e50569e6742c3b9d
title: AssessmentIndicatorDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/base-model-objects/cg-base-model-assessmentindicatordefinition.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-assessmentindicatordefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e83e13016cba539c8604ae6175725acf3b56e18212e59abe6ffa476dc2f9e310
products:
  - Consumer Goods
---

# AssessmentIndicatorDefinition

Define parameters that act as markers of compliance for retail tasks to compare target and actual values. This object is available in API version 47.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`

## Fields

### DataType

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort

**Description:** Type of data the assessment Indicator definition can hold.

Possible values are:

-   `Number`
-   `Boolean`
-   `Percentage`
-   `DateTime`
-   `String`
-   `Decimal`
-   `Picklist`
-   `Multi-Select Picklist`

### Description

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Description of the assessment indicator definition.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** The name of the assessment indicator definition that indicates the parameter to audit. Values can include: Inventory, Facings, Competitor Facings, Share of Shelf.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** ID of the assessment Indicator definition record owner.

This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User
