---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 44262ec13886aad4d7c739bf69dcc25eb2eeca5434b9bd374306505521a0be2a
title: Benefit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/sforce-api-objects-benefit.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-benefit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62119a5c4d46eb0315acf5acb3fb57a183e1b35a8a31a6c142cb5a6cd33dab17
products:
  - Loyalty Management
---

# Benefit

Represents information about benefits associated with the loyalty program. Benefits are mapped to the members based on the tier or other program rules. This object is available in API version 51.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### BenefitActionId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the benefit action.

This is a relationship field.

**Relationship Name:** BenefitAction

**Relationship Type:** Lookup

**Refers To:** BenefitAction

### BenefitTypeId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** ID of the benefit type.

This is a relationship field.

**Relationship Name:** BenefitType

**Relationship Type:** Lookup

**Refers To:** BenefitType

### Description

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Detailed description of loyalty benefit.

### ImageUrl

**Type:** url

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The URL for the image. This field is available in API version 57.0 and later.

### IsActive

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Required. Indicates whether the loyalty benefit is active.

### IsBenefitSelectionAllowed

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether a member is allowed to select the benefit (`true`) or not (`false`). This field is available in API version 57.0 and later.

The default value is `false`.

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

**Description:** The name of the loyalty benefit.

### PrioritySequence

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Priority rating of the loyalty benefit.

### UnitId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The unit of measure for quantity.

This is a relationship field.

**Relationship Name:** Unit

**Relationship Type:** Lookup

**Refers To:** UnitOfMeasure

### Value

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The quantity included in the loyalty benefit.

