---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59cb9ab9b56f66792eaa532971fb93da9baa6cdc452f1e5a5895de93ba94cb53
title: DeliveryTask
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/base-model-objects/cg-base-model-deliverytask.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-deliverytask.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 136886ba19994fbecd9885fd312005277a20a333fed706c268205063649c02b5
products:
  - Consumer Goods
---

# DeliveryTask

Represents information about shipments and orders to be delivered to a store in a visit. This object is available in API version 50.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`

## Fields

### AssessmentTaskId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the associated assessment task.

This is a relationship field.

**Relationship Name:** AssessmentTask

**Relationship Type:** Lookup

**Refers To:** AssessmentTask

### Description

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Description of the delivery task.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp for when the current user last viewed this record.

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** Name of the delievry task.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** ID of the owner of this record.

This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### PlaceId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Location to which delivery is to be made.

This is a polymorphic relationship field.

**Relationship Name:** Place

**Relationship Type:** Lookup

**Refers To:** Address, Location, RetailStore

### Status

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** User defined status of the delivery task.

Possible values are:

-   `Not Started`
-   `In Progress`
-   `Completed`

### StatusCategory

**Type:** picklist

**Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Status of delivery task.

Possible values are:

-   `NotStarted`
-   `InProgress`
-   `Completed`

### VisitId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the visit associated with the delivery task

This is a relationship field.

**Relationship Name:** Visit

**Relationship Type:** Lookup

**Refers To:** Visit
