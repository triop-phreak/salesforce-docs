---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eae39b0c761edb1c35a06dfeac3e7d5b45173455083e41c8c1e3499de0bd9289
title: ShippingCarrierAreaMatchingRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-shippingcarrierareamatchingrule.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shippingcarrierareamatchingrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df6c45d850419542a14f81909a744cb7a3980764e1d1d3a1523dccfd5db191f3
products:
  - Salesforce Platform
---

# ShippingCarrierAreaMatchingRule

Represents a rule that matches a shipment destination address to a shipping carrier area. Each rule compares a part of the address, such as the postal code or city, with a value or range of values by using an operator.

## Version

Introduced in API version 69.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available when at least one of these requirements is met:

- Delivery Estimation Pilot must be enabled for the org and customer-managed carrier transit tables in Delivery Estimation must be enabled for the org.
- Commerce Delivery Service must be enabled for the org and customer-managed carrier transit tables in Delivery Estimation must be enabled for the org.

## Fields

### Country

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Country that the rule applies to.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Shipping Carrier Area Matching Rule.

### Operator

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** How the address value is compared with the rule value: Exact, Prefix, or Range.

### ShippingCarrierAreaId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The [shipping carrier area](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shippingcarrierarea.md) that this rule belongs to.
- **Relationship name:** ShippingCarrierArea
- **Relationship type:** masterdetail
- **Refers to:** ShippingCarrierArea

### Type

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Part of the address that the rule matches: postal code, city, state, or country.

### Value

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Value that the address is compared with. For the Range operator, the start of the range.

### ValueTo

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** End of the range, inclusive. Used with the Range operator.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ShippingCarrierAreaMatchingRuleHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

