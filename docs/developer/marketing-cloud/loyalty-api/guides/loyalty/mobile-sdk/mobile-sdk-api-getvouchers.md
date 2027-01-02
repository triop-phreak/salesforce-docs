---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80620b5074b1281fbe9ef058ea3f939e9128b935dc1ccfd3cb306a00cc2f12ff
title: Member Vouchers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/mobile-sdk-api-getvouchers.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-api-getvouchers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e810367077a2bf16f6b4bc38a54e27d37e657f6d951ef89310600abec611efa8
products:
  - Loyalty Management
---

# Member Vouchers

Retrieve a list of vouchers issued to the member, while asynchronously requesting data from the Member Vouchers API.

## Resource


```java
getVouchers(membershipNumber:voucherStatus:pageNumber:productId:productCategoryId:productName:productCategoryName:sortBy:sortOrder:version:devMode:)
```

## Signature


```java
public func getVouchers(
       membershipNumber: String,
       voucherStatus: [VoucherStatus]? = nil,
       pageNumber: Int? = nil,
       productId: [String]? = nil,
       productCategoryId: [String]? = nil,
       productName: [String]? = nil,
       productCategoryName: [String]? = nil,
       sortBy: SortBy? = nil,
       sortOrder: SortOrder? = nil,
       version: String = LoyaltyAPIVersion.defaultVersion,
       devMode: Bool = false) async throws -> [VoucherModel]
```

## Input Parameters

|Parameter Name|Type|Description|Required or Optional|
|--------------|----|-----------|--------------------|
|`membershipNumber`|String|Unique identifier of the member whose vouchers are being retrieved.|Required|
|`devMode`|Boolean|Indicates whether the request is run in developer mode `(true)` ot not `(false)`.|Optional|
|`pageNumber`|Integer|The page number to be returned. If you don’t specify a value, the first page is returned. Each page contains 200 vouchers, sorted by their date of creation.|Optional|
|`productCategoryId`|String|The ID of a product category associated with the member vouchers to be retrieved. You can specify up to 20 product category IDs.|Optional|
|`productCategoryName`|String|The product category name associated with the vouchers to be retrieved. You can specify up to 20 product categories.|Optional|
|`productId`|String|The product ID associated with the vouchers to be retrieved. You can specify up to 20 product IDs.|Optional|
|`productName`|String|The product name associated with the vouchers to be retrieved. You can specify up to 20 product names.|Optional|
|`voucherStatus`|String|The status of the member vouchers to filter the API response. Possible values are `Issued`, `Cancelled`, or `Expired`.|Optional|
|`sortBy`|String|The voucher field for sorting the API response. The default value is `ExpirationDate`. Possible values are `CreatedDate`, `EffectiveDate`, or `ExpirationDate`.|Optional|
|`sortOrder`|String|The sort order of the API response. The default value is `Ascending`. Possible values are `Ascending` or `Descending`.|Optional|
|`version`|String|Version of the API. The request body is available in version 55.0 and later.|Optional|

## Sample Output


```java
{
    "voucherCount": 4,
    "vouchers": [
        {
            "description": "20% discount on children group party at selected event centers.",
            "discountPercent": 50,
            "effectiveDate": "2023-01-01",
            "expirationDate": "2023-04-01",
            "isVoucherDefinitionActive": true,
            "isVoucherPartiallyRedeemable": false,
            "promotionId": "0c8RO0000000ILdYAM",
            "promotionName": "Birthday Promotion",
            "redeemedValue": 0.0,
            "remainingValue": 0.0,
            "status": "Issued",
            "type": "DiscountPercentage",
            "voucherCode": "VOU10101011",
            "voucherDefinition": "Birthday Discount Voucher",
            "voucherId": "0kDRO00000000Hk2AI",
            "voucherImageUrl": "https://thumbs.dreamstime.com/b/10-percent-discount-24471598.jpg",
            "voucherNumber": "00000001"
        },
        {
            "description": "20% discount on children group party at selected event centers.",
            "discountPercent": 40,
            "effectiveDate": "2023-01-01",
            "expirationDate": "2023-04-01",
            "isVoucherDefinitionActive": true,
            "isVoucherPartiallyRedeemable": false,
            "promotionId": "0c8RO0000000ILdYAM",
            "promotionName": "Birthday Promotion",
            "redeemedValue": 0.0,
            "remainingValue": 0.0,
            "status": "Redeemed",
            "type": "DiscountPercentage",
            "voucherCode": "VOU10101012",
            "voucherDefinition": "Birthday Discount Voucher",
            "voucherId": "0kDRO00000000Hp2AI",
            "voucherImageUrl": "https://thumbs.dreamstime.com/b/10-percent-discount-24471598.jpg",
            "voucherNumber": "00000002"
        },
        {
            "description": "20% discount on children group party at selected event centers.",
            "discountPercent": 40,
            "effectiveDate": "2023-01-01",
            "expirationDate": "2023-06-01",
            "isVoucherDefinitionActive": true,
            "isVoucherPartiallyRedeemable": false,
            "promotionId": "0c8RO0000000ILdYAM",
            "promotionName": "Birthday Promotion",
            "redeemedValue": 0.0,
            "remainingValue": 0.0,
            "status": "Redeemed",
            "type": "DiscountPercentage",
            "voucherCode": "VOU10101012",
            "voucherDefinition": "Birthday Discount Voucher",
            "voucherId": "0kDRO00000000Hp2BI",
            "voucherImageUrl": "https://thumbs.dreamstime.com/b/10-percent-discount-24471598.jpg",
            "voucherNumber": "00000003"
        },
        {
            "description": "20% discount on children group party at selected event centers.",
            "discountPercent": 40,
            "effectiveDate": "2023-01-01",
            "expirationDate": "2023-05-01",
            "isVoucherDefinitionActive": true,
            "isVoucherPartiallyRedeemable": false,
            "promotionId": "0c8RO0000000ILdYAH",
            "promotionName": "Birthday Promotion",
            "redeemedValue": 0.0,
            "remainingValue": 0.0,
            "status": "Expired",
            "type": "DiscountPercentage",
            "voucherCode": "VOU10101012",
            "voucherDefinition": "Birthday Discount Voucher",
            "voucherId": "0kD43872679RO00000000Hp2AI",
            "voucherImageUrl": "https://thumbs.dreamstime.com/b/10-percent-discount-24471598.jpg",
            "voucherNumber": "00000004"
        }
    ]
}

```

## Output Parameters

|Property Name|Type|Description|
|-------------|----|-----------|
|`attributesUrl`|String|The URL of the attribute associated with the voucher.|
|`currencyIsoCode`|String|The currency ISO code in which the member has redeemed the voucher.|
|`description`|String|The description of the voucher issued to the member.|
|`discountPercent`|Integer|The discount percentage that's offered to the member by the voucher.|
|`effectiveDate`|String|The date the member can redeem the voucher.|
|`expirationDate`|String|The date the voucher expires.|
|`faceValue`|Double|The value that the member can redeem using the voucher.|
|`id`|String|The ID of the voucher record.|
|`isVoucherDefinitionActive`|Boolean|Indicates whether the voucher definition associated with the voucher is active (`true`) or not (`false`).|
|`isVoucherPartiallyRedeemable`|Boolean|Indicates whether the voucher can be redeemed across multiple transactions (`true`) or only one transaction (`false`).|
|`partnerAccount`|String|The name of the partner associated with the voucher's voucher definition.|
|`product`|String|The name of the product associated with the voucher definition.|
|`productCategory`|String|The product category associated with the voucher's voucher definition.|
|`productCategoryId`|String|The ID of product category associated with the voucher's voucher definition.|
|`productId`|String|The ID of the product associated with the voucher definition.|
|`promotionId`|String|The ID of the promotion for which the voucher is issued.|
|`promotionName`|String|The name of the promotion for which the voucher is issued.|
|`redeemedValue`|Double|The value that the member has already redeemed from a partially redeemable voucher.|
|`remainingValue`|Double|The remaining value of the voucher after partial redemption.|
|`status`|String|The status of the voucher.|
|`type`|String|The type of voucher issued to the member.|
|`useDate`|String|The date the voucher was redeemed.|
|`voucherCode`|String|The code of the voucher.|
|`voucherDefinition`|String|The name of the voucher definition used to issue the voucher to the member.|
|`voucherImageUrl`|String|The URL of the image associated with the voucher definition. In the promotion record, enter an image URL and ensure that the webpage that hosts the image is publicly accessible.|
|`voucherNumber`|String|The unique number of the voucher.|

