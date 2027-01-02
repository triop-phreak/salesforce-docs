---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5266aacfd2ba833e6f6c6a48d0a9ec8df36c16c3814f1677fa4e1a158e040076
title: ProductVariantAttributeSetOutputRepresentation Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/apex-reference/ns-runtime-industries-cpq/productvariantattributesetoutputrepresentation/apex-class-runtime-industries-cpq-productvariantattributesetoutputrepresentat.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-runtime-industries-cpq-productvariantattributesetoutputrepresentat.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08e95307fcff9215b653f2abc56abafa21dd9b3f341e085477dceb521f79fba7
products:
  - Revenue Cloud
---

# ProductVariantAttributeSetOutputRepresentation Class

Stores the set of attributes that define the variations of a product.

## Namespace

[runtime_industries_cpq](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-runtime-industries-cpq.md)

-   **[ProductVariantAttributeSetOutputRepresentation Constructors](#productvariantattributesetoutputrepresentation-constructors)**  

-   **[ProductVariantAttributeSetOutputRepresentation Properties](#productvariantattributesetoutputrepresentation-properties)**  


    Contains properties of the ProductVariantAttributeSetOutputRepresentation class.


## ProductVariantAttributeSetOutputRepresentation Constructors

The following are constructors for `ProductVariantAttributeSetOutputRepresentation`.

-   **[ProductVariantAttributeSetOutputRepresentation()](#productvariantattributesetoutputrepresentation)**  


    Constructor to create a ProductVariantAttributeSetOutputRepresentation instance.


### `ProductVariantAttributeSetOutputRepresentation()`

Constructor to create a ProductVariantAttributeSetOutputRepresentation instance.

#### Signature

`public ProductVariantAttributeSetOutputRepresentation()`



## ProductVariantAttributeSetOutputRepresentation Properties

Contains properties of the ProductVariantAttributeSetOutputRepresentation class.

The `ProductVariantAttributeSetOutputRepresentation` class includes these properties.

-   **[attributes](#attributes)**  


    Get the map of variation attribute values, where the key is the attribute name and the value is the attribute value.

-   **[description](#description)**  


    Get the description of the variation attribute set.

-   **[developerName](#developername)**  


    Get the developer name of the variation attribute set.

-   **[id](#id)**  


    Get the ID of the variation attribute set.

-   **[label](#label)**  


    Get the label of the variation attribute set.


### `attributes`

Get the map of variation attribute values, where the key is the attribute name and the value is the attribute value.

#### Signature

`public Map<String,runtime_industries_cpq.ProductVariantAttributeValueOutputRepresentation> attributes {get; set;}`



#### Property Value

Type: Map\<String,[runtime_industries_cpq.ProductVariantAttributeValueOutputRepresentation](https://developer.salesforce.com/docs/revenue/revenue-management/productvariantattributevalueoutputrepresentation/apex-class-runtime-industries-cpq-productvariantattributevalueoutputrepresent.md#productvariantattributevalueoutputrepresentation-class)>

### `description`

Get the description of the variation attribute set.

#### Signature

`public String description {get; set;}`



#### Property Value

Type: String

### `developerName`

Get the developer name of the variation attribute set.

#### Signature

`public String developerName {get; set;}`



#### Property Value

Type: String

### `id`

Get the ID of the variation attribute set.

#### Signature

`public String id {get; set;}`



#### Property Value

Type: String

### `label`

Get the label of the variation attribute set.

#### Signature

`public String label {get; set;}`



#### Property Value

Type: String

