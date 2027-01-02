---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 18e232ed00c1501c8aa143e73b372a09ec7c641e94fd2d97734885e7628e824c
title: Address
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-address.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-address.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a93703a369b4baf2b6ac405d8e7d350c89c9c86522927f34b52930d25fe1acb8
products:
  - Salesforce Platform
---

# Address

Represents a mailing, billing, or home address.

## Version

Introduced in API version 39.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The following access checks must be enabled:

- Industries Insurance
- Retail Execution
- Industries Visit
- Field Service
- Order Management
  - Perms: FulfillmentOrder, OrderSummary,AdvancedOrderManagement, OrderCCS
  - Prefs: OrdersEnabled, EnhancedCommerceOrders
- Public Sector
- Employee Experience
- Contact Tracing For Employees
- You can create an address only when creating a location.

## Fields

### Address

- **Type:** address
- **Properties:** Filter, Nillable
- **Description:** The full address.

### AddressType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Picklist of address types. The values are:

- Mailing
- Shipping
- Billing
- Home

### City

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The address city.

### Country

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The address country.

### CountryCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A brief description of the address.

### DrivingDirections

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Directions to the address.

### GeocodeAccuracy

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The level of accuracy of a location’s geographical coordinates compared with its physical address. A geocoding service typically provides this value based on the address’s latitude and longitude coordinates.

### Latitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used with `Longitude` to specify the precise geolocation of the address. Acceptable values are numbers between –90 and 90 with up to 15 decimal places.

### LocationType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Picklist of location types. The available values are:

- Warehouse (default)
- Site
- Van
- Plant

### Longitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used with `Latitude` to specify the precise geolocation of the address. Acceptable values are numbers between –180 and 180 with up to 15 decimal places.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Name of the address.

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** A lookup field to the parent location.

This is a relationship field.
- **Relationship name:** Parent
- **Relationship type:** masterdetail
- **Refers to:** [Location](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-location.html)

### PostalCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The address postal code.

### State

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The address state.

### StateCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Street

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The address street.

### TimeZone

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Picklist of available time zones.

## Usage

**important:** “Address” in Salesforce can also refer to the Address compound field found on many standard objects. When referencing the Address object in your Apex code, always use `Schema.Address` instead of `Address` to prevent confusion with the standard Address compound field. If referencing both the address object and the Address field in the same snippet, you can differentiate between the two by using `System.Address` for the field and `Schema.Address` for the object.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [AddressHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md): Introduced in API version 62.0.

