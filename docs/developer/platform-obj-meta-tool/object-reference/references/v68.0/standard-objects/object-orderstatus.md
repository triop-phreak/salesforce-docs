---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 27d7a346b3db40c81d6020ccde09c27b3dd6a60c3d310ca4c3b2b08662765676
title: OrderStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-orderstatus.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5cb8216cde2c548e97a20e3753b4af1a47e50766b80d354832c65d9b9aa1695d
products:
  - Salesforce Platform
---
# OrderStatus

Represents the status of the order entity.

## Version

Introduced in API version 45.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### ApiName

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** Uniquely identifies a picklist value so it can be retrieved without using an id or primary label.

### IsDefault

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether this is the default order status value `(true)` or not `(false)` in the picklist.
- **Default value:** false

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Master label for this order status value. This display value is the internal label that doesn’t get translated.

### SortOrder

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Number used to sort this value in the order status picklist. These numbers aren’t guaranteed to be sequential, as some previous contract status values might have been deleted.

### StatusCode

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Status of the order.
- **Possible values:**
  - **Activated** — Activated
  - **Draft** — Draft
  - **Superseded-This value is applicable only to Revenue Cloud Advanced users and is available in API version 64.0 and later.** — Superseded-This value is applicable only to Revenue Cloud Advanced users and is available in API version 64.0 and later.

## Usage

This object represents a value in the order status picklist. The order status picklist provides additional information about the status of an Order, such as its current state (`Draft`, `Activated`, or `Superseded`). You can query these records to retrieve the set of values in the order status picklist, and then use that information while processing Order objects to determine more information about a given order. For example, the application could test whether a given order is activated based on its Status value and the value of the StatusCode property in the associated OrderStatus object.

