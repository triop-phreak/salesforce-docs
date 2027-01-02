---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a41101c34ec0aa81a1d31c40942eb97eff3469f233b927353e01b47b6b4a27c3
title: RenewalPriceDetail Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/apex-reference/ns-renew-assets-summary/renewalpricedetail/apex-class-renew-assets-summary-renewalpricedetail.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-renew-assets-summary-renewalpricedetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 709c5e139f98cfd756adfaed63d3e94eaeee11d0b5dad3639542da8ba94fef3e
products:
  - Revenue Cloud
---

# RenewalPriceDetail Class

Contains net unit price and quantity details for an asset to set as sales price for renewal opportunities.

## Namespace

[renew_assets_summary](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-renew-assets-summary.md)

-   **[RenewalPriceDetail Constructors](#renewalpricedetail-constructors)**  


    Learn more about the constructors available with the RenewalPriceDetail class.

-   **[RenewalPriceDetail Properties](#renewalpricedetail-properties)**  


    Learn more about the properties available with the RenewalPriceDetail class.


## RenewalPriceDetail Constructors

Learn more about the constructors available with the RenewalPriceDetail class.

The `RenewalPriceDetail` class includes these constructors.

-   **[RenewalPriceDetail(netUnitPrice, quantity)](#renewalpricedetailnetunitprice-quantity)**  


    Initializes the RenewalPriceDetail class that contains net unit price and quantity information.


### `RenewalPriceDetail(netUnitPrice, quantity)`

Initializes the RenewalPriceDetail class that contains net unit price and quantity information.

#### Signature

`public RenewalPriceDetail(Decimal netUnitPrice, Decimal quantity)`



#### Parameters

**_netUnitPrice_**

Type: Decimal

The net unit price of the asset.

**_quantity_**

Type: Decimal

The quantity of the asset.

## RenewalPriceDetail Properties

Learn more about the properties available with the RenewalPriceDetail class.

The `RenewalPriceDetail` class includes these properties.

-   **[netUnitPrice](#netunitprice)**  


    Get or set the net unit price of the asset.

-   **[quantity](#quantity)**  


    Get or set the quantity of the asset.


### `netUnitPrice`

Get or set the net unit price of the asset.

#### Signature

`public Decimal netUnitPrice {get; set;}`



#### Property Value

Type: Decimal

### `quantity`

Get or set the quantity of the asset.

#### Signature

`public Decimal quantity {get; set;}`



#### Property Value

Type: Decimal

