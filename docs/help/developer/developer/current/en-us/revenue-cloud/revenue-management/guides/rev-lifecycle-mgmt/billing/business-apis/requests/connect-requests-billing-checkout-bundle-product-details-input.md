---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0acf1a4865e890a5b7757eb3f8356e6e38f0ac6ba2c457d3553f66c0a624dca0
title: Bundle Product Details Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-billing-checkout-bundle-product-details-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-billing-checkout-bundle-product-details-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9345b32e6cdcf1f206e003b278a46897b3671e01d36abdcc86e4314cb21efac3
products:
  - Revenue Cloud
---

# Bundle Product Details Input

Input representation of a bundle line item's child product. Recursive to support nested bundles.

## JSON Example


```nolang
{
  "productId": "01txx0000004C92",
  "productName": "Add-On Support",
  "transactionId": "TXN-ADD-ON-SUPPORT-001",
  "associatedTransactionPricing": "IncludedInBundlePrice",
  "quantity": 1,
  "unitPrice": 50.00,
  "netUnitPrice": 50.00,
  "lineTotal": 50.00,
  "sellingModelType": "TermDefined",
  "periodBoundary": "DayOfPeriod",
  "billingDayOfMonth": 1,
  "billingTermUnit": "Month",
  "billingTerm": 12,
  "taxTreatmentId": "0cXxx0000004C93",
  "billingTreatmentId": "0cYxx0000004C94",
  "bundleProductDetails": []
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`associated​Transaction​Pricing`|String|When your transaction is part of a bundle, this value describes how the child transaction is priced in relation to the primary transaction. The default value is `IncludedInBundlePrice`. Valid values are `IncludedInBundlePrice` or `NotIncludedInBundlePrice`.|Optional|68.0|
|`billing​Day​Of​Month`|Integer|The day of the month a recurring billing process is scheduled to occur for the transaction. Required when `periodBoundary` is `DayOfPeriod`.|Optional|68.0|
|`billing​Term`|Integer|Number of billing term units. Must be `1` for `OneTime` selling models.|Optional|68.0|
|`billing​Term​Unit`|String|Unit of measurement for the billing term. Required when `sellingModelType` is `TermDefined` or `Evergreen`. Valid values are `OneTime`, `Day`, `Week`, `Month`, `Quarter`, `SemiAnnual`, `Year`, or `BillingMilestonePlan`.|Optional|68.0|
|`billing​Treatment​Id`|String|ID of the billing treatment used to create the billing schedule for the transaction. If you don't specify a `billingTreatmentId`, the org-default `billingTreatmentId` is considered.|Optional|68.0|
|`bundle​Product​Details`|[Bundle Product Details Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-billing-checkout-bundle-product-details-input.md)[]|Nested array of child products for bundle-of-bundles scenarios, including pricing.|Optional|68.0|
|`line​Total`|Double|Net unit price multiplied by quantity.|Required|68.0|
|`net​Unit​Price`|Double|Net unit price after discount calculation.|Optional|68.0|
|`period​Boundary`|String|Period boundary for the billing schedule. Required when `sellingModelType` is `TermDefined` or `Evergreen`. Valid values are `AlignToCalendar`, `Anniversary`, `DayOfPeriod`, or `LastDayOfPeriod`.|Optional|68.0|
|`product​Id`|String|Product ID of the child component.|Required|68.0|
|`product​Name`|String|Product name of the child component.|Optional|68.0|
|`quantity`|Integer|Quantity of the child component.|Required|68.0|
|`selling​Model​Type`|String|Selling model of the child component. Defaults to `OneTime`. A `TermDefined` or `Evergreen` value requires `billingTermUnit`. Valid values are `OneTime`, `TermDefined`, or `Evergreen`.|Optional|68.0|
|`tax​Treatment​Id`|String|ID of the tax treatment used to calculate tax for the transaction. If you don't specify a `taxTreatmentId`, the org-default `taxTreatmentId` is considered.|Optional|68.0|
|`transaction​Id`|String|Client-supplied transaction identifier for this line item. Used as the transaction ID on the generated billing transaction and as the grouping key for its bundle components. Defaults to the product name or product ID when omitted.|Optional|68.0|
|`unit​Price`|Double|Price per unit before any discounts are applied.|Required|68.0|

