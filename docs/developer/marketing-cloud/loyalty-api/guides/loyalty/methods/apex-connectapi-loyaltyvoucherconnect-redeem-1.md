---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 324d54d66b29f01b91e99d6e85f53b943f1e7fa3cae4ef112acbb360305a38a3
title: redeem(programName, membershipNumber, voucherCode)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/methods/apex-connectapi-loyaltyvoucherconnect-redeem-1.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-connectapi-loyaltyvoucherconnect-redeem-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 02288a82d58a4c963689104d23b8c159f9a184634984e0beba969728a7f86ac3
products:
  - Loyalty Management
---

# redeem(programName, membershipNumber, voucherCode)

Redeem a voucher for a program member. The status of the voucher gets updated to redeemed and the use date gets updated to the current date.

## API Version

51.0

## Requires Chatter

Yes

## Signature

`public static ConnectApi.RedeemVoucherOutput redeem(String programName, String membershipNumber, String voucherCode)`



## Parameters

**_programName_**

Type: String

The loyalty program name.

**_membershipNumber_**

Type: String

The loyalty program membership number.

**_voucherCode_**

Type: String

The voucher code to redeem.

**note:** The voucher definition associated with the voucher code must be active to redeem the voucher.

## Status Code

Returns HTTP 201 on success.

