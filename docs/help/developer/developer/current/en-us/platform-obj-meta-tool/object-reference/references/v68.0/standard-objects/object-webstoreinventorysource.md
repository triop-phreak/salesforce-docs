---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 060d4a48306ed76a149346f86ca04baf4b8e70f921e7454ac4c86f66c9422ec8
title: WebStoreInventorySource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-webstoreinventorysource.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webstoreinventorysource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e6aae51a5ccbfb63ef0a3295e54ce4eb556da5aef08e8f141a26dccb6cf79d7
products:
  - Salesforce Platform
---
# WebStoreInventorySource

Used to configure the inventory source for a webstore.

## Version

Introduced in API version 57.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DoesAllowGuestInventoryLevel

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 65.0
- **Description:** Indicates whether guest users can view a product’s inventory levels when guest checkout is disabled.
- **Default value:** false

### InventoryCacheTtl

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 59.0
- **Description:** Amount of time in seconds before cache expires.

### InventoryDimension

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 59.0
- **Description:** Specifies which field within inventory levels to use to determine availability.

Possible values are `AvailableToFulfill,AvailableToOrder,OnHand`.

### IsBopisEnabled

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the location supports buy online, pick up in store.

The default value is `false`.
- **Default value:** false

### IsChkInvOnActiveCartEnabled

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 64.0
- **Description:** Indicates whether the inventory is checked when a customer adds or edits an item in the active cart.

If an admin wants to enable the inventory check feature for their store, they must set this value to `true`.

The default value is `true`.
- **Default value:** true

### IsDefault

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether this is the default inventory source value (`true`) or not (`false`).

The default value is `false`.
- **Default value:** false

### IsEnabled

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the default inventory source is active.

The default value is `false`.
- **Default value:** false

### LocationSourceExtRef

- **Type:** string
- **Properties:** Group, Nillable
- **Introduced:** API version 58.0
- **Description:** The external reference identifier associated with the `LocationSourceId`.

### LocationSourceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The location ID or location group ID for this webstore.

This field is a polymorphic relationship field.
- **Relationship name:** LocationSource
- **Relationship type:** polymorphic
- **Refers to:** [Location](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-location.html), [LocationGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-locationgroup.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The source name for this entity.

### ReservationDurationInSeconds

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The amount of time in seconds that a reservation stays active and doesn’t expire. Required for implementations using Omnichannel Inventory.

### WebStoreId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The unique store ID related to this inventory source.

This field is a relationship field.
- **Relationship name:** WebStore
- **Relationship type:** masterdetail
- **Refers to:** [WebStore](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webstore.html)

