---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b01cdae6a74ca2c4448b9cf4e04c14a01b14f184eece978e47c20523a04ee4c7
title: OrderDeliveryMethod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-orderdeliverymethod.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderdeliverymethod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e701cdc8d4c3f97e0484384cac494428bdc68f58f69d9925e6463c57c3459f0
products:
  - Salesforce Platform
---
# OrderDeliveryMethod

Shows the customizations and options that a buyer selected for their delivery method.

## Version

Introduced in API version 48.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- To access Commerce Orders entities, your org must have a Salesforce Order Management license. Commerce Orders entities are available only in Lightning Experience.

## Fields

### Carrier

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 47.0
- **Description:** The carrier that the buyer chose for their delivery method. Developers must add values to this field.

### ClassOfService

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 47.0
- **Description:** The carrier class of service that the buyer chose for their delivery method. Developers must add values to this field.

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Description of the delivery method.

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 47.0
- **Description:** Assign new delivery groups to active delivery methods.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. Default name of this record.

### ProductId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 47.0
- **Description:** Optional. This product represents a delivery charge order product for a delivery using this delivery method. For example, you could create a product that represents an overnight express charge and assign it to an overnight express delivery method.
- **Relationship name:** Product
- **Relationship type:** relationship
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html)

### ReferenceNumber

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 46.0
- **Description:** Reference number for an external delivery method.

### ShippingCarrierMethodId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 61.0
- **Description:** Optional. A specific shipping service provided by a shipping carrier, such as Ground, 2Day, and NextDay. Depends on the range of transit times available for each carrier.
- **Relationship name:** ShippingCarrierMethod
- **Relationship type:** relationship
- **Refers to:** [ShippingCarrierMethod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shippingcarriermethod.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [OrderDeliveryMethodChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

