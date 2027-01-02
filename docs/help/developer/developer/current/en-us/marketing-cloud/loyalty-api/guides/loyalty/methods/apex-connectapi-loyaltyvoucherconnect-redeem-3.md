---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e0837c3d1c6a748c3217f362962bda84b95dde03f25922a6878b25b5a72ef89
title: redeem(programName, membershipNumber, voucherCode, voucherNumber, amount)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/methods/apex-connectapi-loyaltyvoucherconnect-redeem-3.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-connectapi-loyaltyvoucherconnect-redeem-3.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 21a21551baea4393208c61468c73338706ff5d93f07711db49a7af508d2146e1
products:
  - Loyalty Management
---

# `redeem(programName, membershipNumber, voucherCode, voucherNumber, amount)`

Redeem partial value of a voucher for a program member. The status of the voucher gets updated to redeemed and the use date gets updated to the current date.

## API Version

55.0

## Requires Chatter

No

## Signature

`public static ConnectApi.RedeemVoucherOutput redeem(String programName, String membershipNumber, String voucherCode, String voucherNumber, ConnectApi.RedeemVoucherInput amount)`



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

**_voucherNumber_**

Type: String

The auto-generated voucher number.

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
     ConnectApi.RedeemVoucherOutput output = ConnectApi.LoyaltyVoucherConnect.redeem('DemoProgram', 'M1234', 'VC001', '00000006', redeemInput);
}
```

