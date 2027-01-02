---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5111d7c715974e13c8a66246835b4d8c9f49c1cc49d24659d23fc95ae44d84c5
title: UnitOfMeasureOutputRepresentation Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/apex-reference/ns-runtime-industries-cpq/unitofmeasureoutputrepresentation/apex-class-runtime-industries-cpq-unitofmeasureoutputrepresentation.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-runtime-industries-cpq-unitofmeasureoutputrepresentation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5381d00ff13986c021b6efaa70f295b9b321d8182785f3794e18b84e68e23604
products:
  - Revenue Cloud
---

# UnitOfMeasureOutputRepresentation Class

Represents the unit of measure for a product. This class contains information about how product quantities are measured, including the unit code, name, scale, and rounding method.

## Namespace

[runtime_industries_cpq](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-runtime-industries-cpq.md)

-   **[UnitOfMeasureOutputRepresentation Constructor](#unitofmeasureoutputrepresentation-constructor)**  


    Learn more about the constructor that's available with the UnitOfMeasureOutputRepresentation class.

-   **[UnitOfMeasureOutputRepresentation Properties](#unitofmeasureoutputrepresentation-properties)**  


    Contains properties to include unit of measure details for products.


## UnitOfMeasureOutputRepresentation Constructor

Learn more about the constructor that's available with the UnitOfMeasureOutputRepresentation class.

The `UnitOfMeasureOutputRepresentation` class includes this constructor.

-   **[UnitOfMeasureOutputRepresentation(apexObj)](#unitofmeasureoutputrepresentationapexobj)**  


    Constructor to create a UnitOfMeasureOutputRepresentation instance from a ConnectApi UnitOfMeasureOutputRepresentation object.


### `UnitOfMeasureOutputRepresentation(apexObj)`

Constructor to create a UnitOfMeasureOutputRepresentation instance from a ConnectApi UnitOfMeasureOutputRepresentation object.

#### Signature

`public UnitOfMeasureOutputRepresentation(ConnectApi.UnitOfMeasureOutputRepresentation apexObj)`



#### Parameters

**_apexObj_**

Type: ConnectApi.UnitOfMeasureOutputRepresentation

The ConnectApi unit of measure representation object to convert to UnitOfMeasureOutputRepresentation.

## UnitOfMeasureOutputRepresentation Properties

Contains properties to include unit of measure details for products.

The `UnitOfMeasureOutputRepresentation` class includes these properties.

-   **[id](#id)**  


    Get the ID of the unitofmeasure.

-   **[name](#name)**  


    Get the name of the unitofmeasure.

-   **[roundingMethod](#roundingmethod)**  


    Get the roundingmethod value.

-   **[scale](#scale)**  


    Get the scale value.

-   **[unitCode](#unitcode)**  


    Get the unitcode value.


### `id`

Get the ID of the unitofmeasure.

#### Signature

`public String id {get; set;}`



#### Property Value

Type: String

### `name`

Get the name of the unitofmeasure.

#### Signature

`public String name {get; set;}`



#### Property Value

Type: String

### `roundingMethod`

Get the roundingmethod value.

#### Signature

`public String roundingMethod {get; set;}`



#### Property Value

Type: String

### `scale`

Get the scale value.

#### Signature

`public Integer scale {get; set;}`



#### Property Value

Type: Integer

### `unitCode`

Get the unitcode value.

#### Signature

`public String unitCode {get; set;}`



#### Property Value

Type: String

