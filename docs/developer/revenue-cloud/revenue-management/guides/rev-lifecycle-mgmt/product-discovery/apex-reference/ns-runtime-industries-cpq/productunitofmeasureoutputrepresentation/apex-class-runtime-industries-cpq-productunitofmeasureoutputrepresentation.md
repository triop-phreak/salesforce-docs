---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a512d862e08de849900102a41af7015a61e9a7e422c99e795fa46e457d98f2d0
title: ProductUnitOfMeasureOutputRepresentation Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/apex-reference/ns-runtime-industries-cpq/productunitofmeasureoutputrepresentation/apex-class-runtime-industries-cpq-productunitofmeasureoutputrepresentation.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-runtime-industries-cpq-productunitofmeasureoutputrepresentation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 273b9dae00e3d1f11d15a2e30cb50142105b3e12cc29bc8fc7205f699417cf19
products:
  - Revenue Cloud
---

# ProductUnitOfMeasureOutputRepresentation Class

Represents a unit of measure that's available for a product, including whether it's the base or default unit and whether it's orderable.

## Namespace

[runtime_industries_cpq](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-runtime-industries-cpq.md)

-   **[ProductUnitOfMeasureOutputRepresentation Constructor](#productunitofmeasureoutputrepresentation-constructor)**  


    Learn more about the constructor that's available with the ProductUnitOfMeasureOutputRepresentation class.

-   **[ProductUnitOfMeasureOutputRepresentation Properties](#productunitofmeasureoutputrepresentation-properties)**  


    Contains properties to include unit of measure details for products.


## ProductUnitOfMeasureOutputRepresentation Constructor

Learn more about the constructor that's available with the ProductUnitOfMeasureOutputRepresentation class.

The `ProductUnitOfMeasureOutputRepresentation` class includes this constructor.

-   **[ProductUnitOfMeasureOutputRepresentation(apexObj)](#productunitofmeasureoutputrepresentationapexobj)**  


    Constructor to create a ProductUnitOfMeasureOutputRepresentation instance from a ConnectApi.CPQProductUnitOfMeasureOutputRepresentation object.


### `ProductUnitOfMeasureOutputRepresentation(apexObj)`

Constructor to create a ProductUnitOfMeasureOutputRepresentation instance from a ConnectApi.CPQProductUnitOfMeasureOutputRepresentation object.

#### Signature

`public ProductUnitOfMeasureOutputRepresentation(ConnectApi.CPQProductUnitOfMeasureOutputRepresentation apexObj)`



#### Parameters

- _apexObj_

    - : Type: ConnectApi.CPQProductUnitOfMeasureOutputRepresentation

      The ConnectApi CPQProductUnitOfMeasureOutputRepresentation object to convert to ProductUnitOfMeasureOutputRepresentation.

## ProductUnitOfMeasureOutputRepresentation Properties

Contains properties to include unit of measure details for products.

The `ProductUnitOfMeasureOutputRepresentation` class includes these properties.

-   **[id](#id)**  


    Get the ID of the product unit of measure.

-   **[isBaseUnit](#isbaseunit)**  


    Get whether the unit of measure is the base unit of measure for the product.

-   **[isDefaultUnit](#isdefaultunit)**  


    Get whether the unit of measure is the default unit of measure for the product.

-   **[isOrderable](#isorderable)**  


    Get whether the product can be ordered in this unit of measure.

-   **[sequence](#sequence)**  


    Get the sequence of the unit of measure.

-   **[unitOfMeasureInfo](#unitofmeasureinfo)**  


    Get the details of the unit of measure.


### `id`

Get the ID of the product unit of measure.

#### Signature

`public String id {get; set;}`



#### Property Value

Type: String

### `isBaseUnit`

Get whether the unit of measure is the base unit of measure for the product.

#### Signature

`public Boolean isBaseUnit {get; set;}`



#### Property Value

Type: Boolean

### `isDefaultUnit`

Get whether the unit of measure is the default unit of measure for the product.

#### Signature

`public Boolean isDefaultUnit {get; set;}`



#### Property Value

Type: Boolean

### `isOrderable`

Get whether the product can be ordered in this unit of measure.

#### Signature

`public Boolean isOrderable {get; set;}`



#### Property Value

Type: Boolean

### `sequence`

Get the sequence of the unit of measure.

#### Signature

`public Integer sequence {get; set;}`



#### Property Value

Type: Integer

### `unitOfMeasureInfo`

Get the details of the unit of measure.

#### Signature

`public runtime_industries_cpq.UnitOfMeasureOutputRepresentation unitOfMeasureInfo {get; set;}`



#### Property Value

Type: [runtime_industries_cpq.UnitOfMeasureOutputRepresentation](https://developer.salesforce.com/docs/revenue/revenue-management/unitofmeasureoutputrepresentation/apex-class-runtime-industries-cpq-unitofmeasureoutputrepresentation.md#unitofmeasureoutputrepresentation-class)

