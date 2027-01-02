---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6bd4d0b95a3902c5c64f5c4583102174ebf44970378bdd0d738a85a44afe7964
title: ProductQuantityOutputRepresentation Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/apex-reference/ns-runtime-industries-cpq/productquantityoutputrepresentation/apex-class-runtime-industries-cpq-productquantityoutputrepresentation.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-runtime-industries-cpq-productquantityoutputrepresentation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a31cb8eb4e79b8c7ba60750edc6c6821e201fd2f366dbeb92acc0877d6e5eaa7
products:
  - Revenue Cloud
---

# ProductQuantityOutputRepresentation Class

Represents the quantity constraints and current quantity for a product in the product discovery context.

## Namespace

[runtime_industries_cpq](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-runtime-industries-cpq.md)

-   **[ProductQuantityOutputRepresentation Properties](#productquantityoutputrepresentation-properties)**  


## ProductQuantityOutputRepresentation Properties

The following are properties for `ProductQuantityOutputRepresentation`.

-   **[maxQuantity](#maxquantity)**  


    Get or set the maximum quantity allowed for the product.

-   **[minQuantity](#minquantity)**  


    Get or set the minimum quantity allowed for the product.

-   **[quantity](#quantity)**  


    Get or set the current quantity of the product.


### `maxQuantity`

Get or set the maximum quantity allowed for the product.

#### Signature

`public Double maxQuantity {get; set;}`



#### Property Value

Type: Double

### `minQuantity`

Get or set the minimum quantity allowed for the product.

#### Signature

`public Double minQuantity {get; set;}`



#### Property Value

Type: Double

### `quantity`

Get or set the current quantity of the product.

#### Signature

`public Double quantity {get; set;}`



#### Property Value

Type: Double

