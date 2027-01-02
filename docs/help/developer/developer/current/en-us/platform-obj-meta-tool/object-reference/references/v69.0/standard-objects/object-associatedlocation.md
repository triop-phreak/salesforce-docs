---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a676eddb4d32f59ef0349791fbc00b6fac3748c834017e0ee4b5839e9642de5
title: AssociatedLocation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-associatedlocation.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-associatedlocation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 40f7c9c317b057b0661b5a2b77828138839922e95a1580a4856ce9a993474aef
products:
  - Salesforce Platform
---

# AssociatedLocation

Represents a link between an account and a location in Field Service. You can associate multiple accounts with one location. For example, a shopping center location may have multiple customer accounts.

## Version

Introduced in API version 39.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Field Service must be enabled.

## Fields

### ActiveFrom

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Date and time the associated location is active.

### ActiveTo

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Date and time the associated location stops being active.

### AssociatedLocationNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Auto-generated number identifying the associated location.

### CageCode

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Introduced:** API version 68.0

### LocationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The location associated with the address.

This is a relationship field.
- **Relationship name:** Location
- **Relationship type:** relationship
- **Refers to:** [Location](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-location.html)

### ParentRecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The account associated with the location.

This is a relationship field.
- **Relationship name:** ParentRecord
- **Relationship type:** masterdetail
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Picklist of address types. The values are:

- Bill To
- Ship To

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [AssociatedLocationChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

- [AssociatedLocationHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

