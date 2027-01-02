---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57ac4a5f0e936d04e2aae348348fd8e9c6c07ecadb942e68b9436f41595d4f8f
title: ProductSellingModelOptionOutputRepresentation Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/apex-reference/ns-runtime-industries-cpq/productsellingmodeloptionoutputrepresentation/apex-class-ricpq-productsellingmodeloptionor.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-ricpq-productsellingmodeloptionor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 728bb53548d06b3d6aee1282ff8437de27b63685024e6e8bb6ea94994754358d
products:
  - Revenue Cloud
---

# ProductSellingModelOptionOutputRepresentation Class

Represents a selling model option available for a product, which defines how the product can be sold (such as subscription, one-time, or usage-based).

## Namespace

[runtime_industries_cpq](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-runtime-industries-cpq.md)

-   **[ProductSellingModelOptionOutputRepresentation Properties](#productsellingmodeloptionoutputrepresentation-properties)**  


    Learn more about the properties available with the ProductSellingModelOptionOutputRepresentation class.


## ProductSellingModelOptionOutputRepresentation Properties

Learn more about the properties available with the ProductSellingModelOptionOutputRepresentation class.

The `ProductSellingModelOptionOutputRepresentation` class includes these properties.

-   **[id](#id)**  


    Get or set the unique identifier of the product selling model option.

-   **[productId](#productid)**  


    Get or set the identifier of the product that this selling model option applies to.

-   **[productSellingModel](#productsellingmodel)**  


    Get or set the product selling model details for this option.

-   **[productSellingModelId](#productsellingmodelid)**  


    Get or set the identifier of the product selling model for this option.


### `id`

Get or set the unique identifier of the product selling model option.

#### Signature

`public String id {get; set;}`



#### Property Value

Type: String

### `productId`

Get or set the identifier of the product that this selling model option applies to.

#### Signature

`public String productId {get; set;}`



#### Property Value

Type: String

### `productSellingModel`

Get or set the product selling model details for this option.

#### Signature

`public runtime_industries_cpq.ProductSellingModelOutputRepresentation productSellingModel {get; set;}`



#### Property Value

Type: runtime_industries_cpq.ProductSellingModelOutputRepresentation

### `productSellingModelId`

Get or set the identifier of the product selling model for this option.

#### Signature

`public String productSellingModelId {get; set;}`



#### Property Value

Type: String

