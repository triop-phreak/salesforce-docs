---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1b9ecb484e11b2af6b57f4141cbabff2f1e5c899fee5c647a03d30f521665f2
title: Visit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/base-model-objects/cg-base-model-visit.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-visit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0100e18c49a2fce9135a3dd289d54bcbf4f602cc125a41bd7726dd83550833b3
products:
  - Consumer Goods
---

# Visit

Track information related to a field rep’s visit to a retail store where they perform retail activities. This object is available in API version 47.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`

## Fields

### AccountId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The account that is associated with a visit. This field is available in API versions 48.0 and later.

This is a relationship field.

**Relationship Name:** Account

**Relationship Type:** Lookup

**Refers To:** Account

### ActualVisitEndTime

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The date and time when the visit ended.

### ActualVisitStartTime

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The date and time when the visit started.

### AddressId

**Type:** reference

**Properties:** Filter, Group, Nillable, Sort

**Description:** The address of the retail store where the visit must be conducted. This field is available in API versions 52.0 and later. Not applicable for the enhanced model of Consumer Goods cloud.

This is a relationship field.

**Relationship Name:** Address

**Relationship Type:** Lookup

**Refers To:** Address

### ContactId

**Type:** reference

**Properties:** Filter, Group, Nillable, Sort

**Description:** The person to contact at the retail store during a visit. This field is available in API versions 52.0 and later. Not applicable for the enhanced model of Consumer Goods cloud.

This is a relationship field.

**Relationship Name:** Contact

**Relationship Type:** Lookup

**Refers To:** Contact

### ContextId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The purpose of a visit, such as claim, business license application, or work type. This field is available in API versions 48.0 and later. Not applicable for the enhanced model of Consumer Goods cloud.

This is a polymorphic relationship field.

**Relationship Name:** Context

**Relationship Type:** Lookup

**Refers To:** Asset, Case

### InstructionDescription

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Special instructions provided by a sales manager or an admin that a sales rep refers to during a visit. Not applicable for the enhanced model of Consumer Goods cloud.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### LocationId

**Type:** reference

**Properties:** Filter, Group, Nillable, Sort

**Description:** The location of the retail store where visit must be conducted. This field is available in API versions 52.0 and later.

This is a relationship field.

**Relationship Name:** Location

**Relationship Type:** Lookup

**Refers To:** Location

### Name

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** Unique identifier for the visit record.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** ID of the visit record owner.

This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### ParentVisitId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** If this visit is the child of a larger group visit, this field is used to provide a link to that visit.

This is a relationship field.

**Relationship Name:** ParentVisit

**Relationship Type:** Lookup

**Refers To:** Visit

### PlaceId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** ID of the place that sales reps visit.

This is a polymorphic relationship field.

**Relationship Name:** Place

**Relationship Type:** Lookup

**Refers To:** Address, ContactPointAddress, Location, RetailStore

### PlannedVisitEndTime

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The date and time when the visit is expected to end.

### PlannedVisitStartTime

**Type:** dateTime

**Properties:** Create, Filter, Sort, Update

**Description:** The date and time when the visit is expected to start.

### RetailStoreId

**Type:** reference

**Properties:** Filter, Group, Nillable, Sort

**Description:** The retail store where the visit is conducted. This field is available in API versions 52.0 and later. Used in CG Cloud base model to assign a retail store. Not applicable for the enhanced model of Consumer Goods cloud.

This is a relationship field.

**Relationship Name:** RetailStore

**Relationship Type:** Lookup

**Refers To:** RetailStore

### Status

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update

**Description:** The status of the visit. Sales reps’ can’t edit this field. This is a static picklist. The values of the picklist aren’t displayed in the Object Manager.

Possible values are:

-   `Planned`
-   `InProgress`
-   `Completed`
-   `Abandoned`
-   `Unscheduled`
-   `None`
-   `Error`

### StatusRemarks

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The reasons for abandoning or completing the visit as provided by the sales rep. Not applicable for the enhanced model of Consumer Goods cloud.

### UserId

**Type:** reference

**Properties:** Filter, Group, Nillable, Sort

**Description:** The user associated with the visit.

This is a relationship field.

**Relationship Name:** User

**Relationship Type:** Lookup

**Refers To:** User

### VisitPriority

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The priority of the visit. Not applicable for the enhanced model of Consumer Goods cloud.

Possible values are:

-   `High`
-   `Medium`
-   `Low`

### VisitorId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the sales representative visiting the store. Not applicable for the enhanced model of Consumer Goods cloud.

This is a polymorphic relationship field.

**Relationship Name:** Visitor

**Relationship Type:** Lookup

**Refers To:** Contact, User
