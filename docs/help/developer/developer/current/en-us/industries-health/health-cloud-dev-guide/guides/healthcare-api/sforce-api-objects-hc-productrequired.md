---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 96bdad4abc2bdef3c200d2de55d4b4d9b47f8c57faea54276004a44efe21b33d
title: ProductRequired
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-hc-productrequired.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-hc-productrequired.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c687bf400651f323cff0a416c04cb9aa186510365abb527a7b16907799514169
products:
  - Life Sciences
---

# ProductRequired

Represents a product that is needed to complete a visit.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the product required was last modified. Its label in the user interface is Last Modified Date.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the product required was last viewed.

### ParentRecordId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The work order or work order line item that the product is required for.

### ParentRecordType

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Indicates whether the parent record is a work order or a work order line item.

### Product2Id

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The required product.

### ProductName

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The name of the product required.

### ProductRequiredNumber

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: (Read only) Auto-generated number identifying the product required.

### QuantityRequired

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Quantity required of the product.

### QuantityUnitOfMeasure

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Units of the required product

## Usage

Required products can be added to work types, work orders, and work order line items to ensure that the assigned service resource arrives with the right equipment.

Adding required products to work types saves you time and keeps your business processes consistent. Work orders and work order line items inherit their work type’s required products. For example, if all light bulb replacement jobs require a ladder and a light bulb, add the ladder and light bulb as required products to your Light Bulb Replacement work type. When it’s time to create a work order for a customer’s light bulb replacement, applying that work type to the work order adds the required products.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [ProductRequiredFeed](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [ProductRequiredHistory](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

