---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e99d48856fdd77a7f2bcb371baac8af4fb3cac42e292d8d647ea912432481d2
title: VehicleUserAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/base-model-objects/cg-base-model-vehicleuserassignment.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-vehicleuserassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 44cb860d209dd2aa0212c1bc6220b5c63787a0dab955cef55852ee95f1fd0bae
products:
  - Consumer Goods
---

# VehicleUserAssignment

Represents the assignment of a vehicle to a driver. Vehicle is a moving location. This object is available in API version 51.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`

## Fields

### ActualEndDateTime

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The actual end time of the assignment.

### ActualStartDateTime

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The actual start time of a driver's association with a vehicle.

### DriverId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The ID of the driver.

This is a polymorphic relationship field.

**Relationship Name:** Driver

**Relationship Type:** Lookup

**Refers To:** Contact, User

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

**Description:** Name of the association.

### PlannedEndDateTime

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The planned end time of a driver's association with a vehicle.

### PlannedStartDateTime

**Type:** dateTime

**Properties:** Create, Filter, Sort, Update

**Description:** The planned start time of a driver's association with a vehicle.

### Status

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The status of a vehicle assignment.

Possible values are:

-   `Assigned`
-   `InProgress`
-   `Completed`

### VehicleId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The ID of the van.

This is a relationship field.

**Relationship Name:** Vehicle

**Relationship Type:** Master-Detail

**Refers To:** Location
