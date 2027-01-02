---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68ecf5065606f32772d6ab859a961122f263c750c71858087f218a049c2bec75
title: ProductRequired
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-productrequired.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productrequired.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f5acea926ed502b9d0f770b63bf248d91fd2d001173ac1038da71f38697dd40
products:
  - Salesforce Platform
---
# ProductRequired

Represents a product that is needed to complete a work order or work order line item in field service.

## Version

Introduced in API version 39.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Field Service must be enabled.

## Fields

### ParentRecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The work order or work order line item that the product is required for.

This is a polymorphic relationship field.
- **Relationship name:** ParentRecord
- **Relationship type:** polymorphic
- **Refers to:** Visit, [WorkOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorder.html), [WorkOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorderlineitem.html), [WorkType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-worktype.html)

### ParentRecordType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Indicates whether the parent record is a work order or a work order line item.

### Product2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The required product.

This is a relationship field.
- **Relationship name:** Product2
- **Relationship type:** relationship
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html)

### ProductName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the product required.

### ProductRequiredNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** (Read only) Auto-generated number identifying the product required.

### QuantityRequired

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Quantity required of the product.

### QuantityUnitOfMeasure

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Units of the required product; for example, kilograms or liters. Quantity Unit of Measure picklist values are inherited from the Quantity Unit of Measure field on products.

## Usage

Required products can be added to work types, work orders, and work order line items to ensure that the assigned service resource arrives with the right equipment.

Adding required products to work types saves you time and keeps your business processes consistent. Work orders and work order line items inherit their work type’s required products. For example, if all light bulb replacement jobs require a ladder and a light bulb, add the ladder and light bulb as required products to your Light Bulb Replacement work type. When it’s time to create a work order for a customer’s light bulb replacement, applying that work type to the work order adds the required products.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ProductRequiredChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [ProductRequiredFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [ProductRequiredHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

