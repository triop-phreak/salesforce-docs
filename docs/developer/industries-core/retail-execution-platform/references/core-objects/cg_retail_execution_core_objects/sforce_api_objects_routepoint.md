---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f523035641981bca5b04538a3b9937600beeb45c3418f89ed2aa82c83b967c28
title: RoutePoint
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_routepoint.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_routepoint.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 390241ad872bf0d333d17b2e661bd51d29f9a626dcdf6f6475cf7768a0536b31
products:
  - Consumer Goods
---
# RoutePoint

Each row represents the relationship between a route and an account, specifying the visit sequence and the validity dates for the scheduled visits in a tour. This object helps to efficiently plan and manage visits for accounts during a tour.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

**Type:** reference

**Properties:** Filter, Group, Nillable, Sort

**Description:** Account associated with the route point.

This is a relationship field.

**Relationship Name:** Account

**Relationship Type:** Lookup

**Refers To:** Account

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

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

### RouteId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The route for the related record.

This is a relationship field.

**Relationship Name:** Route

**Relationship Type:** Master-Detail

**Refers To:** Route

### ScheduledVisitDay

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the day of the week when customer visit is scheduled in a trip list.

Possible values are:

-   `Friday`
-   `Monday`
-   `Saturday`
-   `Sunday`
-   `Thursday`
-   `Tuesday`
-   `Wednesday`

### Sequence

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The sequence of the visit on the tour, based on the route.

### ValidFrom

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The start date for the route point relationship.

### ValidTo

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The end date for the route point relationship.

### VisitSpecId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The visit specification to use for the route.

This is a relationship field.

**Relationship Name:** VisitSpec

**Relationship Type:** Lookup

**Refers To:** VisitSpec

### VisitingPointId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The reference record related to the route.

This is a polymorphic relationship field.

**Relationship Name:** VisitingPoint

**Relationship Type:** Lookup

**Refers To:** Account, Location

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[RoutePointHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.
