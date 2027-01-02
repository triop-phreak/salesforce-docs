---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d6ae186f957dbe03b4d524d981175262129c1fb92052b3a28e3bde4307123bd
title: ServiceResourceCapacity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-serviceresourcecapacity.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceresourcecapacity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ae01f539106aa9013c7966cc914eb06185d2f98a4dd1aec448f635f89483f7a
products:
  - Salesforce Platform
---
# ServiceResourceCapacity

Represents the maximum number of scheduled hours or number of service appointments that a capacity-based service resource can complete within a specific time period.

## Version

Introduced in API version 38.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Special Access Rules
- Field Service must be enabled.

## Fields

### CapacityInHours

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The number of hours that the resource can work per time period. You must fill out this field, the `CapacityInWorkItems` field, or both.

### CapacityInWorkItems

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The total number of service appointments that the resource can complete per time period. You must fill out this field, the `CapacityInHours` field, or both.

### CapacityNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** (Read only) An auto-generated number identifying the capacity record.

### EndDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The date the capacity ends; for example, the end date of a contract.

### MinutesUsed

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 65.0

### ServiceResourceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The associated service resource. You can set multiple capacities for a resource as long as their start and end dates do not overlap.
- **Relationship name:** ServiceResource
- **Relationship type:** masterdetail
- **Refers to:** [ServiceResource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceresource.html)

### StartDate

- **Type:** date
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The date the capacity goes into effect.

### TimePeriod

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Days, Hours, or Months. For example, if a resource can work 80 hours per month, the capacity’s `Time Period` would be `Month` and `Hours per Time Period` would be `80`.

### WorkItemsAllocated

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 65.0

## Usage

Service resources who are capacity-based can only work a certain number of hours or complete a certain number of service appointments within a specified time period. Contractors tend to be capacity-based. To indicate that a service resource is capacity-based, select **Capacity-Based** on the service resource record, then create a capacity record for the service resource.

You must fill out at least one of these fields: `CapacityInWorkItems` and `CapacityInHours`. If you’re using the Field Service managed package and would like to measure capacity both in hours and in number of work items, enter a value for both. The resource is considered to reach their capacity based on whichever term is met first—hours or number of work items.

**important:** If you aren’t using the Field Service managed package, capacity serves more as a suggestion than a rule. Resources can still be as scheduled beyond their capacity, and you aren’t notified when a resource exceeds their capacity.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ServiceResourceCapacityChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 54.0.

- [ServiceResourceCapacityFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [ServiceResourceCapacityHistory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceresourcecapacityhistory.md)

