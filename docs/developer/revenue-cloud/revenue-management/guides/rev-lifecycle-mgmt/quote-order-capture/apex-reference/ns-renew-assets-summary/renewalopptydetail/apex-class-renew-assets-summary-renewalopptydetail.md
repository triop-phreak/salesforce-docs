---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aafde66fb07addf00ec43b2fe442dfa85543c44605f6c090a0a076799097d28e
title: RenewalOpptyDetail Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/apex-reference/ns-renew-assets-summary/renewalopptydetail/apex-class-renew-assets-summary-renewalopptydetail.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-renew-assets-summary-renewalopptydetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b29302a8b241cb94b44c70b6b229433793f318bba0699802e61a12bb40128b14
products:
  - Revenue Cloud
---

# RenewalOpptyDetail Class

Contains asset details and renewal pricing information for creating renewal opportunities.

## Namespace

[renew_assets_summary](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-renew-assets-summary.md)

-   **[RenewalOpptyDetail Constructors](#renewalopptydetail-constructors)**  


    Learn more about the constructors available with the RenewalOpptyDetail class.

-   **[RenewalOpptyDetail Properties](#renewalopptydetail-properties)**  


    Learn more about the properties available with the RenewalOpptyDetail class.


## RenewalOpptyDetail Constructors

Learn more about the constructors available with the RenewalOpptyDetail class.

The `RenewalOpptyDetail` class includes these constructors.

-   **[RenewalOpptyDetail(assetId, startDate, endDate, productId, account, priceBookId, priceBookEntryId, lastAssetActionSubtype, renewalPriceDetails, opportunityProductId, orderItem, rootAssetOpportunity, lastAssetAction, totalLineAmount)](#renewalopptydetailassetid-startdate-enddate-productid-account-pricebookid-pricebookentryid-lastassetactionsubtype-renewalpricedetails-opportunityproductid-orderitem-rootassetopportunity-lastassetaction-totallineamount)**  


    Initializes the RenewalOpptyDetail class that contains asset details and renewal pricing information.


### `RenewalOpptyDetail(assetId, startDate, endDate, productId, account, priceBookId, priceBookEntryId, lastAssetActionSubtype, renewalPriceDetails, opportunityProductId, orderItem, rootAssetOpportunity, lastAssetAction, totalLineAmount)`

Initializes the RenewalOpptyDetail class that contains asset details and renewal pricing information.

#### Signature

`public RenewalOpptyDetail(String assetId, Date startDate, Date endDate, String productId, String account, String priceBookId, String priceBookEntryId, String lastAssetActionSubtype, List<renew_assets_summary.RenewalPriceDetail> renewalPriceDetails, String opportunityProductId, String orderItem, String rootAssetOpportunity, String lastAssetAction, Decimal totalLineAmount)`



#### Parameters

**_assetId_**

Type: String

The ID of the asset.

**_startDate_**

Type: Date

The start date of the asset.

**_endDate_**

Type: Date

The end date of the asset.

**_productId_**

Type: String

The ID of the product associated with the asset.

**_account_**

Type: String

The ID of the account.

**_priceBookId_**

Type: String

The ID of the price book.

**_priceBookEntryId_**

Type: String

The ID of the price book entry.

**_lastAssetActionSubtype_**

Type: String

The subtype of the last action performed on the asset. Valid value is `Start Date Adjustment`.

**_renewalPriceDetails_**

Type: List\<[renew_assets_summary.RenewalPriceDetail](https://developer.salesforce.com/docs/revenue/revenue-management/renewalpricedetail/apex-class-renew-assets-summary-renewalpricedetail.md#renewalpricedetail-class)>

List of renewal price details for the asset.

**_opportunityProductId_**

Type: String

The ID of the associated opportunity product.

**_orderItem_**

Type: String

The ID of the associated order item.

**_rootAssetOpportunity_**

Type: String

The ID of the root asset opportunity.

**_lastAssetAction_**

Type: String

The last action performed on the asset.

-   `Initial Sale`
-   `Upsell`
-   `Downsell`
-   `Renewal`
-   `Cancellation`

**_totalLineAmount_**

Type: Decimal

The total line amount for the asset.

## RenewalOpptyDetail Properties

Learn more about the properties available with the RenewalOpptyDetail class.

The `RenewalOpptyDetail` class includes these properties.

-   **[account](#account)**  


    Get or set the ID of the account.

-   **[assetId](#assetid)**  


    Get or set the ID of the asset.

-   **[endDate](#enddate)**  


    Get or set the end date of the asset.

-   **[lastAssetAction](#lastassetaction)**  


    Get or set the last action performed on the asset.

-   **[lastAssetActionSubtype](#lastassetactionsubtype)**  


    Get or set the subtype of the last action performed on the asset.

-   **[opportunityProductId](#opportunityproductid)**  


    Get or set the ID of the associated opportunity product.

-   **[orderItem](#orderitem)**  


    Get or set the ID of the associated order item.

-   **[priceBookEntryId](#pricebookentryid)**  


    Get or set the ID of the price book entry.

-   **[priceBookId](#pricebookid)**  


    Get or set the ID of the price book.

-   **[productId](#productid)**  


    Get or set the ID of the product associated with the asset.

-   **[renewalPriceDetails](#renewalpricedetails)**  


    Get or set the list of renewal price details for the asset.

-   **[rootAssetOpportunity](#rootassetopportunity)**  


    Get or set the ID of the root asset opportunity.

-   **[startDate](#startdate)**  


    Get or set the start date of the asset.

-   **[totalLineAmount](#totallineamount)**  


    Get or set the total line amount for the asset.


### `account`

Get or set the ID of the account.

#### Signature

`public String account {get; set;}`



#### Property Value

Type: String

### `assetId`

Get or set the ID of the asset.

#### Signature

`public String assetId {get; set;}`



#### Property Value

Type: String

### `endDate`

Get or set the end date of the asset.

#### Signature

`public Date endDate {get; set;}`



#### Property Value

Type: Date

### `lastAssetAction`

Get or set the last action performed on the asset.

#### Signature

`public String lastAssetAction {get; set;}`



#### Property Value

Type: String

Valid values are:

-   `Initial Sale`
-   `Upsell`
-   `Downsell`
-   `Renewal`
-   `Cancellation`

### `lastAssetActionSubtype`

Get or set the subtype of the last action performed on the asset.

#### Signature

`public String lastAssetActionSubtype {get; set;}`



#### Property Value

Type: String

Valid value is `Start Date Adjustment`.

### `opportunityProductId`

Get or set the ID of the associated opportunity product.

#### Signature

`public String opportunityProductId {get; set;}`



#### Property Value

Type: String

### `orderItem`

Get or set the ID of the associated order item.

#### Signature

`public String orderItem {get; set;}`



#### Property Value

Type: String

### `priceBookEntryId`

Get or set the ID of the price book entry.

#### Signature

`public String priceBookEntryId {get; set;}`



#### Property Value

Type: String

### `priceBookId`

Get or set the ID of the price book.

#### Signature

`public String priceBookId {get; set;}`



#### Property Value

Type: String

### `productId`

Get or set the ID of the product associated with the asset.

#### Signature

`public String productId {get; set;}`



#### Property Value

Type: String

### `renewalPriceDetails`

Get or set the list of renewal price details for the asset.

#### Signature

`public List<renew_assets_summary.RenewalPriceDetail> renewalPriceDetails {get; set;}`



#### Property Value

Type: List\<[renew_assets_summary.RenewalPriceDetail](https://developer.salesforce.com/docs/revenue/revenue-management/renewalpricedetail/apex-class-renew-assets-summary-renewalpricedetail.md#renewalpricedetail-class)>

### `rootAssetOpportunity`

Get or set the ID of the root asset opportunity.

#### Signature

`public String rootAssetOpportunity {get; set;}`



#### Property Value

Type: String

### `startDate`

Get or set the start date of the asset.

#### Signature

`public Date startDate {get; set;}`



#### Property Value

Type: Date

### `totalLineAmount`

Get or set the total line amount for the asset.

#### Signature

`public Decimal totalLineAmount {get; set;}`



#### Property Value

Type: Decimal

