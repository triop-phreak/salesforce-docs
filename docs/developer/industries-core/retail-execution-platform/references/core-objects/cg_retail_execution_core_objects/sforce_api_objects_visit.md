---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8fa9445d0627d40a28efd99fc222489a6c9ccaf3275063c440c150e2f3853c47
title: Visit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_visit.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_visit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e583068ef7893deffb5918b6a5971a49296d841d4adab27cb3b0d9d62a03e22
products:
  - Consumer Goods
---
# Visit

Represents information about a visit that a manager schedules for a field rep to perform, usually at distributor, supplier, and partner locations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The account that is associated with a visit. In Health Cloud, this field is available in the Account Management feature.

This is a relationship field.

**Relationship Name:** Account

**Relationship Type:** Lookup

**Refers To:** Account

### AccountableId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The accountable person for this visit.

This is a polymorphic relationship field.

**Relationship Name:** Accountable

**Relationship Type:** Lookup

**Refers To:** User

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

**Description:** The address associated with the visit. This field is a relationship field.

**Relationship Name:** Address

**Relationship Type:** Lookup

**Refers To:** Address

### ContactId

**Type:** reference

**Properties:** Filter, Group, Nillable, Sort

**Description:** The contact associated with the visit. This field is a relationship field.

**Relationship Name:** Contact

**Relationship Type:** Lookup

**Refers To:** Contact

### ContextId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The purpose of a visit, such as business license application, or complaint. This field is available in API versions 48.0 and later.

This is a polymorphic relationship field.

**Relationship Name:** Context

**Relationship Type:** Lookup

**Refers To:** Asset, Case

### CreationMethod

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Indicates whether the visit was created by a user or system.

Possible values are:

-   `Automatically`
-   `Manually`

### Description

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The display name or short description of the visit.

### EndGeolc

**Type:** location

**Properties:** Nillable

**Description:** Business partner main-address coordinates captured when the visit is completed or cancelled.

### EndGeolcLatitude

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

### EndGeolcLongitude

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

### InstructionDescription

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Special instructions provided by a sales manager or an admin that a sales rep refers to during a visit.

### IsAllDayEvent

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the visit is an all-day event (true) or not (false).

### IsDstrRelevant

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the visit is relevant for distribution (true) or not (false).

### IsVstCpltOsidRng

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the visit was completed beyond the allowed distance from the store location (true) or not (false).

### IsVstStartOsidRng

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the visit was started beyond the allowed distance from the store location (true) or not (false).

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

**Description:** The location of the dealer or partner where the visit must be conducted. This field is a relationship field.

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

**Description:** If this visit is the child of a larger group visit, this field is used to provide a link to that visit. This field is a relationship field. This field is available with the Life Sciences Cloud for Customer Engagement Add-on license in API version 65.0 and later.

**Relationship Name:** ParentVisit

**Relationship Type:** Lookup

**Refers To:** Visit

### PlaceId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** ID of the location that sales reps visit. In Health Cloud, this field is available in the Account Management feature.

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

**Description:** The date and time when the visit is expected to start. In Health Cloud, this field is available in the Account Management feature.

### ReasonCode

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The reason for non-completion of a visit.

### RetailStoreId

**Type:** reference

**Properties:** Filter, Group, Nillable, Sort

**Description:** The retail store where the visit is conducted. This field is available in API versions 52.0 and later. Used in CG Cloud base model to assign a retail store. Not applicable for the enhanced model of Consumer Goods cloud. This is a relationship field.

**Relationship Name:** RetailStore

**Relationship Type:** Lookup

**Refers To:** RetailStore

### StartGeolc

**Type:** location

**Properties:** Nillable

**Description:** The coordinates of the business partner's location that is captured at the start of a visit.

### StartGeolcLatitude

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

### StartGeolcLongitude

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

### Status

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update

**Description:** The status of a visit. Possible values are: Abandoned Completed InProgress Planned. The default value is Planned . In Health Cloud, this field is available in the Account Management feature.

Possible values are:

-   `Abandoned`
-   `Completed`
-   `Error`
-   `InProgress`
-   `None`
-   `Planned`
-   `Unscheduled`

### StatusRemarks

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The reasons for abandoning or completing the visit as provided by the sales rep.

### TourId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The tour related to the visit.

This is a relationship field.

**Relationship Name:** Tour

**Relationship Type:** Lookup

**Refers To:** Tour

### UserId

**Type:** reference

**Properties:** Filter, Group, Nillable, Sort

**Description:** The user associated with the visit. This field is a relationship field.

**Relationship Name:** User

**Relationship Type:** Lookup

**Refers To:** User

### VisitCreatedDate

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The timestamp indicating when the visit was created.

### VisitPriority

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The priority of the visit. Possible values are: High Low Medium

### VisitSpecId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The visit specification related to the visit.

This is a relationship field.

**Relationship Name:** VisitSpec

**Relationship Type:** Lookup

**Refers To:** VisitSpec

### VisitorId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the sales representative visiting the store.

This is a polymorphic relationship field.

**Relationship Name:** Visitor

**Relationship Type:** Lookup

**Refers To:** Contact, User

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[VisitHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[VisitOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[VisitShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
