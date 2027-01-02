---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 77d70f41f148e72ab0e82309b72100ce6981b2708b4cc250a700510156ec833c
title: AttributeCategoryOutputRepresentation Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/apex-reference/ns-runtime-industries-cpq/attributecategoryoutputrepresentation/apex-class-runtime-industries-cpq-attributecategoryoutputrepresentation.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-runtime-industries-cpq-attributecategoryoutputrepresentation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b10d40e8b57cea3f6c25bd0af6679f89027315926accf263a9684488ec30ff70
products:
  - Revenue Cloud
---

# AttributeCategoryOutputRepresentation Class

Stores details of an attribute such as code, description, usage type, and so on.

## Namespace

[runtime_industries_cpq](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-runtime-industries-cpq.md)

-   **[AttributeCategoryOutputRepresentation Properties](#attributecategoryoutputrepresentation-properties)**  


    Contains properties to include details of an attribute.


## AttributeCategoryOutputRepresentation Properties

Contains properties to include details of an attribute.

The `AttributeCategoryOutputRepresentation` class includes these properties.

-   **[code](#code)**  


    Get the code of the attribute category.

-   **[description](#description)**  


    Get the description of the attribute category.

-   **[id](#id)**  


    Get the ID of the attribute category.

-   **[name](#name)**  


    Get the name of the attribute category.

-   **[records](#records)**  


    Get the attributes of the attribute category.

-   **[sequence](#sequence)**  


    Get the sequence of the attribute category.

-   **[status](#status)**  


    Get the status of the attribute category.

-   **[totalSize](#totalsize)**  


    Get the total size of the attribute category.

-   **[usageType](#usagetype)**  


    Get the usage type of the attribute category.


### `code`

Get the code of the attribute category.

#### Signature

`public String code {get; set;}`



#### Property Value

Type: String

### `description`

Get the description of the attribute category.

#### Signature

`public String description {get; set;}`



#### Property Value

Type: String

### `id`

Get the ID of the attribute category.

#### Signature

`public String id {get; set;}`



#### Property Value

Type: String

### `name`

Get the name of the attribute category.

#### Signature

`public String name {get; set;}`



#### Property Value

Type: String

### `records`

Get the attributes of the attribute category.

#### Signature

`public List<runtime_industries_cpq.ProductAttributeOutputRepresentation> records {get; set;}`



#### Property Value

Type: List\<[runtime_industries_cpq.ProductAttributeOutputRepresentation](https://developer.salesforce.com/docs/revenue/revenue-management/productattributeoutputrepresentation/apex-class-runtime-industries-cpq-productattributeoutputrepresentation.md#productattributeoutputrepresentation-class)>

### `sequence`

Get the sequence of the attribute category.

#### Signature

`public Integer sequence {get; set;}`



#### Property Value

Type: Integer

### `status`

Get the status of the attribute category.

#### Signature

`public String status {get; set;}`



#### Property Value

Type: String

### `totalSize`

Get the total size of the attribute category.

#### Signature

`public Integer totalSize {get; set;}`



#### Property Value

Type: Integer

### `usageType`

Get the usage type of the attribute category.

#### Signature

`public String usageType {get; set;}`



#### Property Value

Type: String

