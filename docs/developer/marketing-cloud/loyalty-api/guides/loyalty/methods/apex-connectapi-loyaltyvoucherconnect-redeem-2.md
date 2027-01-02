---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e4aea36f97e93e485f85b4221d8f141a8bd0819e414064da3bf5b8e8d94f95a4
title: redeem(programName, membershipNumber, voucherCode, amount)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/methods/apex-connectapi-loyaltyvoucherconnect-redeem-2.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-connectapi-loyaltyvoucherconnect-redeem-2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd31c055b7708209d8a4a1e6670ce6a1f6b535441243bfb2890cf3427528eb99
products:
  - Loyalty Management
---

# redeem(programName, membershipNumber, voucherCode, amount)

Redeem partial value of a voucher for a program member. The status of the voucher gets updated to redeemed and the use date gets updated to the current date.

## API Version

53.0

## Requires Chatter

Yes

## Signature

`public static ConnectApi.RedeemVoucherOutput redeem(String programName, String membershipNumber, String voucherCode, ConnectApi.RedeemVoucherInput amount)`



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

**_amount_**

Type: [`ConnectApi.RedeemVoucherInput`](https://developer.salesforce.com/docs/marketing/loyalty-api/input-classes/apex-connectapi-input-redeem-voucher.md)

The value of the voucher to be redeemed.

## Return Value

Type: [`ConnectApi.RedeemVoucherOutput`](https://developer.salesforce.com/docs/marketing/loyalty-api/output-classes/apex-connectapi-output-redeem-voucher-output.md)

## Example


```apex

  public class TestRedeemVoucher {
     ConnectApi.RedeemVoucherInput redeemInput = new ConnectApi.RedeemVoucherInput(); 
     redeemInput.redeemAmount = 10.2;
     ConnectApi.RedeemVoucherOutput output = ConnectApi.LoyaltyVoucherConnect.redeem('DemoProgram', 'M1234', 'VC001', redeemInput);
}
```

