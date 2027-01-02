---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2aa33276549d5958b79465d09c8a0f1109c240b59cd5be6cf70095dfa7d2d8af
title: redeem(programName, membershipNumber, voucherCode, voucherNumber)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/methods/apex-connectapi-loyaltyvoucherconnect-redeem-4.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-connectapi-loyaltyvoucherconnect-redeem-4.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c35c01496050a334f9a1fdda7297b9338a8ef78a28196b869b4339bbe19af43
products:
  - Loyalty Management
---

# `redeem(programName, membershipNumber, voucherCode, voucherNumber)`

Redeem the single-use voucher for a loyalty program member. The status of the voucher gets updated to redeemed and the use date gets updated to the current date.

## API Version

55.0

## Requires Chatter

No

## Signature

`public static ConnectApi.RedeemVoucherOutput redeem(String programName, String membershipNumber, String voucherCode, String voucherNumber)`



## Parameters

**_programName_**

Type: String

Description

**_membershipNumber_**

Type: String

Description

**_voucherCode_**

Type: String

Description

**_voucherNumber_**

Type: String

Description

## Return Value

Type: [`ConnectApi.RedeemVoucherOutput`](https://developer.salesforce.com/docs/marketing/loyalty-api/output-classes/apex-connectapi-output-redeem-voucher-output.md)

## Example


```apex

  public class TestRedeemVoucher {
     ConnectApi.RedeemVoucherOutput output = ConnectApi.LoyaltyVoucherConnect.redeem('DemoProgram', 'M1234', 'VC001', '00000006');
}
```

