---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9b2f82bff2c70a9bb0c2f3283b7fe55fc1aff73cf66f3f374060891aba08db66
title: ProductComponentGroupRepresentation Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/apex-reference/ns-runtime-industries-cpq/productcomponentgrouprepresentation/apex-class-runtime-industries-cpq-productcomponentgrouprepresentation.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-runtime-industries-cpq-productcomponentgrouprepresentation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d75cd1b8525655434209fccec138bf2563e07bf45cbf7df08b808c99f40c190
products:
  - Revenue Cloud
---

# ProductComponentGroupRepresentation Class

Represents a product component group used in bulk product operations. This class is similar to ProductComponentGroupOutputRepresentation but is used specifically for bulk product detail representations where components are represented as BulkProductDetailsRepresentation objects.

## Namespace

[runtime_industries_cpq](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-runtime-industries-cpq.md)

-   **[ProductComponentGroupRepresentation Constructor](#productcomponentgrouprepresentation-constructor)**  


    Learn more about the constructor that's available with the ProductComponentGroupRepresentation class.

-   **[ProductComponentGroupRepresentation Properties](#productcomponentgrouprepresentation-properties)**  


    Contains properties to include details of a product component group used in bulk operations.


## ProductComponentGroupRepresentation Constructor

Learn more about the constructor that's available with the ProductComponentGroupRepresentation class.

The `ProductComponentGroupRepresentation` class includes this constructor.

-   **[ProductComponentGroupRepresentation(apexObj)](#productcomponentgrouprepresentationapexobj)**  


    Constructor to create a ProductComponentGroupRepresentation instance from a ConnectApi CPQProductComponentGroupOutputRepresentation object.


### `ProductComponentGroupRepresentation(apexObj)`

Constructor to create a ProductComponentGroupRepresentation instance from a ConnectApi CPQProductComponentGroupOutputRepresentation object.

#### Signature

`public ProductComponentGroupRepresentation(ConnectApi.CPQProductComponentGroupOutputRepresentation apexObj)`



#### Parameters

**_apexObj_**

Type: ConnectApi.CPQProductComponentGroupOutputRepresentation

The ConnectApi product component group representation object to convert to ProductComponentGroupRepresentation.

## ProductComponentGroupRepresentation Properties

Contains properties to include details of a product component group used in bulk operations.

The `ProductComponentGroupRepresentation` class includes these properties.

-   **[childGroups](#childgroups)**  


    Get the list of childgroup.

-   **[classifications](#classifications)**  


    Get the list of product classifications.

-   **[code](#code)**  


    Get the code of the productcomponentgroup.

-   **[components](#components)**  


    Get the list of component.

-   **[description](#description)**  


    Get the description of the productcomponentgroup.

-   **[id](#id)**  


    Get the ID of the productcomponentgroup.

-   **[name](#name)**  


    Get the name of the productcomponentgroup.

-   **[parentGroupId](#parentgroupid)**  


    Get the ID of the parentgroup.

-   **[parentProductId](#parentproductid)**  


    Get the ID of the parentproduct.

-   **[sequence](#sequence)**  


    Get the sequence value.


### `childGroups`

Get the list of childgroup.

#### Signature

`public List<runtime_industries_cpq.ProductComponentGroupRepresentation> childGroups {get; set;}`



#### Property Value

Type: List\<[runtime_industries_cpq.ProductComponentGroupRepresentation](#productcomponentgrouprepresentation-class)>

### `classifications`

Get the list of product classifications.

#### Signature

`public List<runtime_industries_cpq.ProductClassificationOutputRepresentation> classifications {get; set;}`



#### Property Value

Type: List\<[runtime_industries_cpq.ProductClassificationOutputRepresentation](https://developer.salesforce.com/docs/revenue/revenue-management/productclassificationoutputrepresentation/apex-class-runtime-industries-cpq-productclassificationoutputrepresentation.md#productclassificationoutputrepresentation-class)>

### `code`

Get the code of the productcomponentgroup.

#### Signature

`public String code {get; set;}`



#### Property Value

Type: String

### `components`

Get the list of component.

#### Signature

`public List<runtime_industries_cpq.BulkProductDetailsRepresentation> components {get; set;}`



#### Property Value

Type: List\<[runtime_industries_cpq.BulkProductDetailsRepresentation](https://developer.salesforce.com/docs/revenue/revenue-management/bulkproductdetailsrepresentation/apex-class-runtime-industries-cpq-bulkproductdetailsrepresentation.md#bulkproductdetailsrepresentation-class)>

### `description`

Get the description of the productcomponentgroup.

#### Signature

`public String description {get; set;}`



#### Property Value

Type: String

### `id`

Get the ID of the productcomponentgroup.

#### Signature

`public String id {get; set;}`



#### Property Value

Type: String

### `name`

Get the name of the productcomponentgroup.

#### Signature

`public String name {get; set;}`



#### Property Value

Type: String

### `parentGroupId`

Get the ID of the parentgroup.

#### Signature

`public String parentGroupId {get; set;}`



#### Property Value

Type: String

### `parentProductId`

Get the ID of the parentproduct.

#### Signature

`public String parentProductId {get; set;}`



#### Property Value

Type: String

### `sequence`

Get the sequence value.

#### Signature

`public Integer sequence {get; set;}`



#### Property Value

Type: Integer

