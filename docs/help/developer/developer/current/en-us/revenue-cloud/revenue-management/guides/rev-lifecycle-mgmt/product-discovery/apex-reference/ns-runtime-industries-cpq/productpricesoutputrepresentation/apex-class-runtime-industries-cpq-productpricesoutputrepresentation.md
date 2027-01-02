---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4410e471e109aff8fb60e98582889f1891b84967d20083d94357249b6ef4bf80
title: ProductPricesOutputRepresentation Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/apex-reference/ns-runtime-industries-cpq/productpricesoutputrepresentation/apex-class-runtime-industries-cpq-productpricesoutputrepresentation.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-runtime-industries-cpq-productpricesoutputrepresentation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3eed9863ff70af244daff1d8024825f328cec3cae3a475c3a5c629d160a5bb8a
products:
  - Revenue Cloud
---

# ProductPricesOutputRepresentation Class

Get the price details of a product.

## Namespace

[runtime_industries_cpq](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-runtime-industries-cpq.md)

-   **[ProductPricesOutputRepresentation Properties](#productpricesoutputrepresentation-properties)**  


    Learn more about the properties available with the ProductPricesOutputRepresentation class.


## ProductPricesOutputRepresentation Properties

Learn more about the properties available with the ProductPricesOutputRepresentation class.

The following are properties for `ProductPricesOutputRepresentation`.

-   **[currencyIsoCode](#currencyisocode)**  


    Get or set the ISO currency code for the price.

-   **[effectiveFrom](#effectivefrom)**  


    Get or set the date and time when this price becomes effective.

-   **[effectiveTo](#effectiveto)**  


    Get or set the date and time when this price expires.

-   **[isDefault](#isdefault)**  


    Indicates whether this is the default price for the product.

-   **[isDerived](#isderived)**  


    Indicates whether this price is derived from another price.

-   **[isSelected](#isselected)**  


    Indicates whether this price is currently selected.

-   **[price](#price)**  


    Get or set the price value for the product.

-   **[priceBookEntryId](#pricebookentryid)**  


    Get or set the ID of the price book entry.

-   **[priceBookId](#pricebookid)**  


    Get or set the ID of the price book containing this price.

-   **[pricingModel](#pricingmodel)**  


    Get or set the pricing model associated with this price.


### `currencyIsoCode`

Get or set the ISO currency code for the price.

#### Signature

`public String currencyIsoCode {get; set;}`



#### Property Value

Type: String

### `effectiveFrom`

Get or set the date and time when this price becomes effective.

#### Signature

`public String effectiveFrom {get; set;}`



#### Property Value

Type: String

### `effectiveTo`

Get or set the date and time when this price expires.

#### Signature

`public String effectiveTo {get; set;}`



#### Property Value

Type: String

### `isDefault`

Indicates whether this is the default price for the product.

#### Signature

`public Boolean isDefault {get; set;}`



#### Property Value

Type: Boolean

### `isDerived`

Indicates whether this price is derived from another price.

#### Signature

`public Boolean isDerived {get; set;}`



#### Property Value

Type: Boolean

### `isSelected`

Indicates whether this price is currently selected.

#### Signature

`public Boolean isSelected {get; set;}`



#### Property Value

Type: Boolean

### `price`

Get or set the price value for the product.

#### Signature

`public Double price {get; set;}`



#### Property Value

Type: Double

### `priceBookEntryId`

Get or set the ID of the price book entry.

#### Signature

`public String priceBookEntryId {get; set;}`



#### Property Value

Type: String

### `priceBookId`

Get or set the ID of the price book containing this price.

#### Signature

`public String priceBookId {get; set;}`



#### Property Value

Type: String

### `pricingModel`

Get or set the pricing model associated with this price.

#### Signature

`public runtime_industries_cpq.PricingModelOutputRepresentation pricingModel {get; set;}`



#### Property Value

Type: [runtime_industries_cpq.PricingModelOutputRepresentation](https://developer.salesforce.com/docs/revenue/revenue-management/pricingmodeloutputrepresentation/apex-class-runtime-industries-cpq-pricingmodeloutputrepresentation.md#pricingmodeloutputrepresentation-class)

