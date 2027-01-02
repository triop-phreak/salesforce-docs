---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc4ab3f9d5297d6f4383890ab28bb1c8a4dc41eeda464f0b3269950d0e2607ef
title: Redeem Voucher
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-responses-redeem-voucher-output.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-redeem-voucher-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b520e66bb3d47a18198453fb230bcf32bd376a90ec63639f6e5cc51a84c9afed
products:
  - Loyalty Management
---

# Redeem Voucher

Represents the response for the redeem voucher POST method.

## Sample Response: Reserve


```nolang
{
  "reservationKey": "key1",
  "reservedValue": 16.34,
  "status": "Reserved"
  "currencyIsoCode": "EUR"
}
```

## Sample Response: Reinstate - Reserved to Issued


```nolang
{
  "remainingAmount": 98.32,
  "status": "Issued"
}
```

## Sample Response: Reinstate - Reserved to Expired


```nolang
{
  "status": "Expired"
}
```

## Sample Response: Redeem


```nolang
{
  "remainingAmount": 98.32,
  "status": "Redeemed",
  "currencyIsoCode": "EUR"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`remainingAmount`|Double|The voucher value after redemption.|Small, 53.0|53.0|
|currencyIsoCode|String|The ISO code of the currency.|Small, 53.0|53.0|
|status|VoucherStatus (Enum)|Specifies the status of the voucher.|Small, 62.0|62.0|
|reservationKey|String|Specifies the key used to redeem or reinstate a reserved voucher.|Small, 62.0|62.0|
|reservedValue|Currency|Specifies the amount reserved for partially redeemable vouchers.|Small, 62.0|62.0|

**Note:** If the complete value of the voucher is redeemed, the remaining amount is zero.

