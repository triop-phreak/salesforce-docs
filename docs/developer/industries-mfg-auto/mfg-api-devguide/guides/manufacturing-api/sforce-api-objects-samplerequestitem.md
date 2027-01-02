---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c2b8f81b9a12a2479ddbb3113c23c7ae7af653fa6d467f90b00b6f93ae27521
title: SampleRequestItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-samplerequestitem.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-samplerequestitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90b2f9ec88558fb4892e5b1337146169e9c2a70d75362c8c3cbb60a9ee647b5a
products:
  - Manufacturing
---

# SampleRequestItem

Represents information on items associated with a sample request, including details such as product, custom specifications, quantity and price. This object is available in API version 65.0 and later.

## Supported Calls

`create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()`

## Fields

### Name

-   **Type**: text
-   **Properties**: Filter, Group, idLookup, Sort
-   **Description**: Name of the sample product.

### SampleRequest

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The sample request to which the product is associated.

### SampleItemReference

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Indicates the specific sample product which can be either a standard product or a custom product requirement.

### Product

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: ID of the standard sample product requested in the sample request.

### ProductRequirementSpecification

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The unique product specification required for the sample, if not a standard product.

### ProductCategory

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort
-   **Description**: The category of the sample product being requested.

### Purpose

-   **Type**: text
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The reason for requesting this particular product or sample.

### Quantity

-   **Type**: int
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The quantity of the product or sample requested.

### UnitOfMeasure

-   **Type**: string
-   **Properties**: Filter, Group, Sort
-   **Description**: The unit of measure for the requested sample.

### BatchNumber

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The specific product batch associated with the requested sample product.

### SalesPrice

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The sales price of the sample product.

### CostPrice

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The cost of the sample product.

### AdditionalInfo

-   **Type**: text
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The additional details or special instructions for the sample product.

### PriceBookEntry

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The price book entry defining the sample product's price.

### CostBookEntry

-   **Type**: reference
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The cost book entry defining the sample product's cost.

### ListPrice

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Price of a product as specified in a price book.

