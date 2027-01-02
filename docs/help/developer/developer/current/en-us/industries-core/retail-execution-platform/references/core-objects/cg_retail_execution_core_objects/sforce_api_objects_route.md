---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 886aa41ea38a75bc1354177531870d8418c55df261113a8f8d6671f2059f617b
title: Route
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_route.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_route.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e161bb5c98afc6544be7e18c6b584cf22cefef8439b5a18a8a29905326628418
products:
  - Consumer Goods
---
# Route

Each row details a route, including default start time, vehicle, user, and tour locations. Routes are blueprints for planning tours. They help companies manage tour logistics, streamline tour operations, and optimize deliveries or sales tours.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssigneeId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The user assigned to the tour.

This is a polymorphic relationship field.

**Relationship Name:** Assignee

**Relationship Type:** Lookup

**Refers To:** User

### Description

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The description of the route to create tours.

### EndLocationId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The location to end the tour.

This is a relationship field.

**Relationship Name:** EndLocation

**Relationship Type:** Lookup

**Refers To:** Location

### Frequency

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies how often a routes or visits in a trip list are scheduled.

Possible values are:

-   `Daily`
-   `None`
-   `Weekly`

### InitialActivityStartTm

**Type:** time

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The start time of the initial activity of the tour.

### InternalOrganizationUnitId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The internal organization unit of the route.

This is a relationship field.

**Relationship Name:** InternalOrganizationUnit

**Relationship Type:** Lookup

**Refers To:** InternalOrganizationUnit

### IsTripList

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether a trip list is available (true) or not (false).

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### MotorVehicleId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The vehicle to use for the tour.

This is a relationship field.

**Relationship Name:** MotorVehicle

**Relationship Type:** Lookup

**Refers To:** Location

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** The name of the route.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** ID of the record owner.

This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### PrimaryCargoUnitId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The primary cargo unit of the vehicle for the tour.

This is a relationship field.

**Relationship Name:** PrimaryCargoUnit

**Relationship Type:** Lookup

**Refers To:** Location

### SecondaryCargoUnitId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The secondary cargo unit of the vehicle for the tour.

This is a relationship field.

**Relationship Name:** SecondaryCargoUnit

**Relationship Type:** Lookup

**Refers To:** Location

### StartLocationId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The location to start the tour.

This is a relationship field.

**Relationship Name:** StartLocation

**Relationship Type:** Lookup

**Refers To:** Location

### TourTemplateId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The tour template related to the route.

This is a relationship field.

**Relationship Name:** TourTemplate

**Relationship Type:** Lookup

### UsageType

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Usage type for the route

Possible values are:

-   `Retail`

### ValidFrom

**Type:** date

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The start date of the route.

### ValidTo

**Type:** date

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The end date of the route.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[RouteHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[RouteOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[RouteShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
