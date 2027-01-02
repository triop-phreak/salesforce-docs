---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3c998971836fb5b6e98ed963590c6254d013449bf0c7f78129edfed7373e7b1
title: SampleRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-samplerequest.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-samplerequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e591547be2b958f8f00ca78977e0c183447b3534bba79508e289000634046fa
products:
  - Manufacturing
---

# SampleRequest

Represents a request for product samples, including customer account details, request date and status. This object is available in API version 65.0 and later.

## Supported Calls

`create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()`

## Fields

### Name

-   **Type**: text
-   **Properties**: Filter, Group, idLookup, Sort
-   **Description**: Name of the sample request.

### Account

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The sample request to which the product is associated.

### Contact

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The sample request to which the product is associated.

### SalesRepresentative

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The sample request to which the product is associated.

### Contact

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The sample request to which the product is associated.

### Contact

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The sample request to which the product is associated.

### Contact

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The sample request to which the product is associated.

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

