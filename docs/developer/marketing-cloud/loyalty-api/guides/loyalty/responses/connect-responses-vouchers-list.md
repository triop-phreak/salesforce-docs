---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b86c0680f662f2ad57f15c91181ba08fd7564b8464457e70596fc811c29d91b6
title: Vouchers List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-responses-vouchers-list.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-vouchers-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f26b6eefaa7e96374f8136c03031a85c463c27db866a35b0a554e26d4996839
products:
  - Loyalty Management
---

# Vouchers List

Output representation of the list of vouchers associated with the loyalty program member.

## JSON example


```nolang
{
  "voucherCount": 6,
  "vouchers": [
    {
      "effectiveDate": "2020-11-01",
      "effectiveDateTime":"2020-11-01T07:47:44.000Z",
      "expirationDate": "2021-11-01",
      "expirationDateTime":"2021-11-01T07:33:00.000Z",
      "faceValue": 100,
      "isVoucherDefinitionActive": true,
      "isVoucherPartiallyRedeemable": false,
      "hasTimeBasedVoucherPeriod": true,
      "redeemedValue": 0,
      "remainingValue": 100,
      "status": "Expired",
      "type": "FixedValue",
      "voucherCode": "J4XN26MT",
      "voucherDefinition": "Ajio",
      "voucherId": "0kDT1000000TUwsMAG",
      "voucherNumber": "00005852"
    },
    {
      "effectiveDate": "2020-11-01",
      "expirationDate": "2021-11-01",
      "faceValue": 100,
      "isVoucherDefinitionActive": true,
      "isVoucherPartiallyRedeemable": false,
      "hasTimeBasedVoucherPeriod": false,
      "redeemedValue": 0,
      "remainingValue": 100,
      "status": "Expired",
      "type": "FixedValue",
      "voucherCode": "6PM01LT8",
      "voucherDefinition": "Ajio",
      "voucherId": "0kDT1000000TUjEMAW",
      "voucherNumber": "00005006"
    },
    {
      "effectiveDate": "2020-11-01",
      "expirationDate": "2021-11-01",
      "faceValue": 100,
      "isVoucherDefinitionActive": true,
      "isVoucherPartiallyRedeemable": false,
      "hasTimeBasedVoucherPeriod": false,
      "redeemedValue": 0,
      "remainingValue": 100,
      "status": "Expired",
      "type": "FixedValue",
      "voucherCode": "LEEFAQGE",
      "voucherDefinition": "Ajio",
      "voucherId": "0kDT1000000TUQcMAO",
      "voucherNumber": "00003852"
    },
    {
      "effectiveDate": "2020-11-01",
      "expirationDate": "2021-11-01",
      "faceValue": 100,
      "isVoucherDefinitionActive": true,
      "isVoucherPartiallyRedeemable": false,
      "hasTimeBasedVoucherPeriod": false,
      "redeemedValue": 0,
      "remainingValue": 100,
      "status": "Expired",
      "type": "FixedValue",
      "voucherCode": "9WOYZK2G",
      "voucherDefinition": "Ajio",
      "voucherId": "0kDT1000000TUCyMAO",
      "voucherNumber": "00003006"
    },
    {
      "effectiveDate": "2020-11-01",
      "expirationDate": "2021-11-01",
      "faceValue": 100,
      "isVoucherDefinitionActive": true,
      "isVoucherPartiallyRedeemable": false,
      "hasTimeBasedVoucherPeriod": false,
      "redeemedValue": 0,
      "remainingValue": 100,
      "status": "Expired",
      "type": "FixedValue",
      "voucherCode": "6PLO64G1",
      "voucherDefinition": "Ajio",
      "voucherId": "0kDT1000000TU6yMAG",
      "voucherNumber": "00002634"
    },
    {
      "effectiveDate": "2020-11-01",
      "expirationDate": "2021-11-01",
      "faceValue": 100,
      "isVoucherDefinitionActive": true,
      "isVoucherPartiallyRedeemable": false,
      "hasTimeBasedVoucherPeriod": false,
      "redeemedValue": 0,
      "remainingValue": 100,
      "status": "Expired",
      "type": "FixedValue",
      "voucherCode": "K54Y02BK",
      "voucherDefinition": "Ajio",
      "voucherId": "0kDT1000000TTuKMAW",
      "voucherNumber": "00001850"
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`voucherCount`|Integer|The number of vouchers returned by the API request.|Small, 58.0|58.0|
|`vouchers`|[Voucher](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-voucher.md)|The details of the vouchers.|Small, 58.0|58.0|

