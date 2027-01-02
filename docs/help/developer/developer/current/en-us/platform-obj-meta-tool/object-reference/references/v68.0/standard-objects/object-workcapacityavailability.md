---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5114b55c89badd23854a0fb130f024b4987043c36c35f55c0f8a19d112246970
title: WorkCapacityAvailability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-workcapacityavailability.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workcapacityavailability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8714bb792fbb812a2f01c00a018ec40d08f3ad1191006d0159cfa0b5e62fd4f5
products:
  - Salesforce Platform
---
# WorkCapacityAvailability

Represents the available work capacity for a specific time and service territory.

## Version

Introduced in API version 59.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AvailCapacityHours

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The number of available capacity in hours in the time frame the user defined for a service territory.

### AvailCapacityMinutes

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The number of available capacity in minutes in the time frame the user defined for a service territory.

### EndDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The end date of the total available capacity.

### LastReferencedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` isn’t null, the user accessed this record or list view indirectly.

### OwnerId

- **Type:** reference
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** The ID of the owner of this object.

This field is a polymorphic relationship field.
- **Relationship name:** Owner
- **Relationship type:** relationship
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ServiceTerritoryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the service territory of the work capacity availability calculation.

This field is a relationship field.
- **Relationship name:** ServiceTerritory
- **Relationship type:** relationship
- **Refers to:** [ServiceTerritory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceterritory.html)

### StartDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The start date of the total available capacity.

### TimePeriod

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The time period the user selected when creating the work capacity limit. The value is copied from the `TimePeriod` field of the WorkCapacityLimit object.
- **Possible values:**
  - **Day** (default)
- **Default value:** Day

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [WorkCapacityAvailabilityFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [WorkCapacityAvailabilityShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

