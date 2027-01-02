---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ec1d84731b25076589f1dd7325da59390fab6de472b2a8933669aa53f07e543a
title: ProductVariantAttributeOutputRepresentation Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/apex-reference/ns-runtime-industries-cpq/productvariantattributeoutputrepresentation/apex-class-runtime-industries-cpq-productvariantattributeoutputrepresentation.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-runtime-industries-cpq-productvariantattributeoutputrepresentation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a4c740c0dbcefec5aefeea9107785227e5affc4bfb5eef3d5f2714b864b7461
products:
  - Revenue Cloud
---

# ProductVariantAttributeOutputRepresentation Class

Stores details of an attribute that defines a product variation, including the field and its label.

## Namespace

[runtime_industries_cpq](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-runtime-industries-cpq.md)

-   **[ProductVariantAttributeOutputRepresentation Constructors](#productvariantattributeoutputrepresentation-constructors)**  

-   **[ProductVariantAttributeOutputRepresentation Properties](#productvariantattributeoutputrepresentation-properties)**  


    Contains properties of the ProductVariantAttributeOutputRepresentation class.


## ProductVariantAttributeOutputRepresentation Constructors

The following are constructors for `ProductVariantAttributeOutputRepresentation`.

-   **[ProductVariantAttributeOutputRepresentation()](#productvariantattributeoutputrepresentation)**  


    Constructor to create a ProductVariantAttributeOutputRepresentation instance.


### `ProductVariantAttributeOutputRepresentation()`

Constructor to create a ProductVariantAttributeOutputRepresentation instance.

#### Signature

`public ProductVariantAttributeOutputRepresentation()`



## ProductVariantAttributeOutputRepresentation Properties

Contains properties of the ProductVariantAttributeOutputRepresentation class.

The `ProductVariantAttributeOutputRepresentation` class includes these properties.

-   **[attributeSetItemId](#attributesetitemid)**  


    Get the ID of the variation attribute set item.

-   **[fieldApiName](#fieldapiname)**  


    Get the API name of the field that defines the variation attribute.

-   **[fieldId](#fieldid)**  


    Get the ID of the field that defines the variation attribute.

-   **[fieldLabel](#fieldlabel)**  


    Get the label of the field that defines the variation attribute.


### `attributeSetItemId`

Get the ID of the variation attribute set item.

#### Signature

`public String attributeSetItemId {get; set;}`



#### Property Value

Type: String

### `fieldApiName`

Get the API name of the field that defines the variation attribute.

#### Signature

`public String fieldApiName {get; set;}`



#### Property Value

Type: String

### `fieldId`

Get the ID of the field that defines the variation attribute.

#### Signature

`public String fieldId {get; set;}`



#### Property Value

Type: String

### `fieldLabel`

Get the label of the field that defines the variation attribute.

#### Signature

`public String fieldLabel {get; set;}`



#### Property Value

Type: String

