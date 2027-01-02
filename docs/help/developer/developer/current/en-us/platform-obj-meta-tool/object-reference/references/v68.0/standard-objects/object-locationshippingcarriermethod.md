---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 809cff024262b4844d4bf3d0d4a719af64cd82737b99b06b245afd25d0c12da6
title: LocationShippingCarrierMethod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-locationshippingcarriermethod.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-locationshippingcarriermethod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e9a258fcaac5b0048078e39ec63ab618be8c7fd7d562f8a47c7fdfa417515c1
products:
  - Salesforce Platform
---
# LocationShippingCarrierMethod

The available shipping carrier services associated with a location or location group. Allows the assignment of different shipping methods to a specific location and enables flexibility and customization in the shipping process.

## Version

Introduced in API version 61.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The LocationShippingCarrierMethod object is available only if the B2B Commerce or D2C Commerce license is enabled.

## Fields

### FridayPickUpTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 67.0

### LocationSourceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The location source ID.

This is a polymorphic relationship field.
- **Relationship name:** LocationSource
- **Relationship type:** polymorphic
- **Refers to:** [Location](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-location.html), [LocationGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-locationgroup.html)

### MondayPickUpTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 67.0

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Name of the shipping carrier service associated with the location or location group.

### PickupTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 66.0
- **Description:** The time when the shipping carrier picks up the order from the associated location or location group.

### ProcessingTime

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 67.0

### ProcessingTimeUnit

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 67.0

### SaturdayPickUpTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 67.0

### ShippingCarrierMethodId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Shipping carrier method ID.

This is a relationship field.
- **Relationship name:** ShippingCarrierMethod
- **Relationship type:** relationship
- **Refers to:** [ShippingCarrierMethod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shippingcarriermethod.html)

### SundayPickUpTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 67.0

### ThursdayPickUpTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 67.0

### TuesdayPickUpTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 67.0

### WednesdayPickUpTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 67.0

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [LocationShippingCarrierMethodHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [LocationShippingCarrierMethodFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

