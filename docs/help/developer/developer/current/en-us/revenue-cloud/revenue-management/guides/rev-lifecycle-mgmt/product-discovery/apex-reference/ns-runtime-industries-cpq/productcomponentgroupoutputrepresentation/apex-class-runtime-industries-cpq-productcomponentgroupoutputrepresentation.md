---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e3bff27b9ef0f420671e5cfa1a4118afce0c3f13ab21b7e53912b2ab20ed6ad5
title: ProductComponentGroupOutputRepresentation Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/apex-reference/ns-runtime-industries-cpq/productcomponentgroupoutputrepresentation/apex-class-runtime-industries-cpq-productcomponentgroupoutputrepresentation.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-runtime-industries-cpq-productcomponentgroupoutputrepresentation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e2850399747e4507adfa01c04e782c5222e3685b37bbc3fc5d822cf25d7d2f2
products:
  - Revenue Cloud
---

# ProductComponentGroupOutputRepresentation Class

Get details of the product component group in a product classification.

## Namespace

[runtime_industries_cpq](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-runtime-industries-cpq.md)

-   **[ProductComponentGroupOutputRepresentation Properties](#productcomponentgroupoutputrepresentation-properties)**  


    Learn more about the properties available with the ProductComponentGroupOutputRepresentation class.


## ProductComponentGroupOutputRepresentation Properties

Learn more about the properties available with the ProductComponentGroupOutputRepresentation class.

The `ProductComponentGroupOutputRepresentation` class includes these properties.

-   **[childGroups](#childgroups)**  


    Get the child groups associated with a product component group.

-   **[classifications](#classifications)**  


    Get the list of classifications for the product component group.

-   **[code](#code)**  


    Get the code of the product component group.

-   **[components](#components)**  


    Get the details of components within the product component group.

-   **[description](#description)**  


    Get the description of the product component group.

-   **[id](#id)**  


    Get the ID of the product component group.

-   **[name](#name)**  


    Get the name of the product component group.

-   **[parentGroupId](#parentgroupid)**  


    Get the ID of the parent group.

-   **[parentProductId](#parentproductid)**  


    Get the parent Product2 ID of the product component group.

-   **[sequence](#sequence)**  


    Get the sequence of the product component group.


### `childGroups`

Get the child groups associated with a product component group.

#### Signature

`public List<runtime_industries_cpq.ProductComponentGroupOutputRepresentation> childGroups {get; set;}`



#### Property Value

Type: List\<[runtime_industries_cpq.ProductComponentGroupOutputRepresentation](#productcomponentgroupoutputrepresentation-class)>

### `classifications`

Get the list of classifications for the product component group.

#### Signature

`public List<runtime_industries_cpq.ProductClassificationOutputRepresentation> classifications {get; set;}`



#### Property Value

Type: List\<[runtime_industries_cpq.ProductClassificationOutputRepresentation](https://developer.salesforce.com/docs/revenue/revenue-management/productclassificationoutputrepresentation/apex-class-runtime-industries-cpq-productclassificationoutputrepresentation.md#productclassificationoutputrepresentation-class)>

### `code`

Get the code of the product component group.

#### Signature

`public String code {get; set;}`



#### Property Value

Type: String

### `components`

Get the details of components within the product component group.

#### Signature

`public List<runtime_industries_cpq.ProductDetailsRepresentation> components {get; set;}`



#### Property Value

Type: List\<[runtime_industries_cpq.ProductDetailsRepresentation](https://developer.salesforce.com/docs/revenue/revenue-management/productdetailsrepresentation/apex-class-runtime-industries-cpq-productdetailsrepresentation.md#productdetailsrepresentation-class)>

### `description`

Get the description of the product component group.

#### Signature

`public String description {get; set;}`



#### Property Value

Type: String

### `id`

Get the ID of the product component group.

#### Signature

`public String id {get; set;}`



#### Property Value

Type: String

### `name`

Get the name of the product component group.

#### Signature

`public String name {get; set;}`



#### Property Value

Type: String

### `parentGroupId`

Get the ID of the parent group.

#### Signature

`public String parentGroupId {get; set;}`



#### Property Value

Type: String

### `parentProductId`

Get the parent Product2 ID of the product component group.

#### Signature

`public String parentProductId {get; set;}`



#### Property Value

Type: String

### `sequence`

Get the sequence of the product component group.

#### Signature

`public Integer sequence {get; set;}`



#### Property Value

Type: Integer

