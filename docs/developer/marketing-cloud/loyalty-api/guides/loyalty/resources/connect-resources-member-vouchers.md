---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d27c1231f0723e10b9a936c675f2e35fd70b88907f9d8b6855f63cab43d1864b
title: Member Vouchers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/resources/connect-resources-member-vouchers.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-member-vouchers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2da10734674d21b1342e0f33e6d754fe5144edc898a88461cd34c7f5787292f4
products:
  - Loyalty Management
---

# Member Vouchers

Get vouchers that have been issued to a loyalty program member.

## Resource


```nolang
/loyalty/programs/${programName}/members/${membershipNumber}/vouchers
```

## Resource Examples


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v58.0
/loyalty/programs/NTO/members/M1/vouchers
```


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v58.0
/loyalty/programs/NTO/members/M1/vouchers?voucherStatus=Cancelled,Expired
```


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v58.0
/loyalty/programs/NTO/members/M1/vouchers?pageNumber=2&voucherStatus=Issued&productName=Linea,Creta
```

## Available Version

58.0

## Requires Chatter

No

## HTTP Methods

GET

## Query Parameters

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`pageNumber`|Integer|The page number to be returned. If you don’t specify a value, the first page is returned.|Optional|58.0|
|`productCategoryId`|String|The ID of a product category associated with the member vouchers to be retrieved.|Optional|58.0|
|`productCategoryName`|String|The product category name associated with the vouchers to be retrieved.|Optional|58.0|
|`productId`|String|The product ID associated with the vouchers to be retrieved.|Optional|58.0|
|`productName`|String|The product name associated with the vouchers to be retrieved.|Optional|58.0|
|`voucherStatus`|String|The status of the member vouchers to filter the API response. Possible values are `Cancelled`, `Expired`, `Issued`, or `Redeemed`.|Optional|58.0|
|`sortBy`|String|The voucher field for sorting the API response. The default value is `ExpirationDate`. Possible values are `CreatedDate`, `EffectiveDate`, or `ExpirationDate`.|Optional|58.0|
|`sortOrder`|String|The sort order of the API response. The default value is `Ascending`. Possible values are Ascending or Descending.|Optional|58.0|

**Note:** Each page contains 200 vouchers, sorted by their date of creation.

**Note:** You can specify up to 20 product category IDs.

**Note:** You can specify up to 20 product categories.

**Note:** You can specify up to 20 product IDs.

**Note:** You can specify up to 20 product names.

## Response Body for GET

[Vouchers List](https://developer.salesforce.com/docs/marketing/loyalty-api/responses/connect-responses-vouchers-list.md)

