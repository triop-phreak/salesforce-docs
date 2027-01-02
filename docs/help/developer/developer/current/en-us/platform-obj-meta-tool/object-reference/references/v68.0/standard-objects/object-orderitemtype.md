---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b1343100ac7272d13f342b4a49a643b78a44e6334571323f6a0e654c2ed31fac
title: OrderItemType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-orderitemtype.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemtype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5f511d572dbe3982ce9791bea85618202a4338996adf0eb67aea661aeb58df0
products:
  - Salesforce Platform
---
# OrderItemType

Shows whether the order product is a product line or charge line.

## Version

Introduced in API version 48.0.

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
- **Description:** Indicates whether this is the default order item type status value `(true)` or not `(false)` in the picklist.
- **Default value:** false

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Master label for this order item type status value. This display value is the internal label that doesn’t get translated.

### SortOrder

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Number used to sort this value in the order item status picklist. These numbers aren’t guaranteed to be sequential, as some previous contract status values might have been deleted.

### TypeCode

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Code indicating the type of order item.
- **Possible values:**
  - **Charge** — Charge — API Name DeliveryCharge.
  - **Product** — Product — For API Name Product.

