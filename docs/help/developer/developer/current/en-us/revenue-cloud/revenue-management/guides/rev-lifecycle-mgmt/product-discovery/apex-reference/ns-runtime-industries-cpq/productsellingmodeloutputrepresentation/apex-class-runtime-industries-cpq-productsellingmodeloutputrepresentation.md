---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 31165b85849844d964c50771025182f7c1ee06eab5c4b8757423da4259f49650
title: ProductSellingModelOutputRepresentation Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/apex-reference/ns-runtime-industries-cpq/productsellingmodeloutputrepresentation/apex-class-runtime-industries-cpq-productsellingmodeloutputrepresentation.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-runtime-industries-cpq-productsellingmodeloutputrepresentation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5250e2186d90c563399c9571aa1290e90fa28620537ef6bfae285543694ea503
products:
  - Revenue Cloud
---

# ProductSellingModelOutputRepresentation Class

Represents a product selling model that defines how a product is sold, including the selling model type, pricing term, and status.

## Namespace

[runtime_industries_cpq](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-runtime-industries-cpq.md)

-   **[ProductSellingModelOutputRepresentation Properties](#productsellingmodeloutputrepresentation-properties)**  


    Learn more about the properties available with the ProductSellingModelOutputRepresentation class.


## ProductSellingModelOutputRepresentation Properties

Learn more about the properties available with the ProductSellingModelOutputRepresentation class.

The `ProductSellingModelOutputRepresentation` class includes these properties.

-   **[id](#id)**  


    Get or set the unique identifier of the product selling model.

-   **[name](#name)**  


    Get or set the name of the product selling model.

-   **[pricingTerm](#pricingterm)**  


    Get or set the pricing term value, which represents the duration or quantity for the pricing term unit.

-   **[pricingTermUnit](#pricingtermunit)**  


    Get or set the unit for the pricing term, such as "Month", "Year", or "Day".

-   **[sellingModelType](#sellingmodeltype)**  


    Get or set the type of selling model, such as "Subscription", "OneTime", or "Usage".

-   **[status](#status)**  


    Get or set the status of the product selling model, such as "Active" or "Inactive".


### `id`

Get or set the unique identifier of the product selling model.

#### Signature

`public String id {get; set;}`



#### Property Value

Type: String

### `name`

Get or set the name of the product selling model.

#### Signature

`public String name {get; set;}`



#### Property Value

Type: String

### `pricingTerm`

Get or set the pricing term value, which represents the duration or quantity for the pricing term unit.

#### Signature

`public Integer pricingTerm {get; set;}`



#### Property Value

Type: Integer

### `pricingTermUnit`

Get or set the unit for the pricing term, such as "Month", "Year", or "Day".

#### Signature

`public String pricingTermUnit {get; set;}`



#### Property Value

Type: String

### `sellingModelType`

Get or set the type of selling model, such as "Subscription", "OneTime", or "Usage".

#### Signature

`public String sellingModelType {get; set;}`



#### Property Value

Type: String

### `status`

Get or set the status of the product selling model, such as "Active" or "Inactive".

#### Signature

`public String status {get; set;}`



#### Property Value

Type: String

