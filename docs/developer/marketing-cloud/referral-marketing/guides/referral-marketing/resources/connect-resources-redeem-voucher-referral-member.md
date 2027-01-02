---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54a52c684fc43a38940ec2b146ddf73a1f00a27bf7e0cd999dba9d1ba967360d
title: Redeem Voucher (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/resources/connect-resources-redeem-voucher-referral-member.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/connect-resources-redeem-voucher-referral-member.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d839e4ad77578002c75cbae7df0aaf71ed49abb4110a1fb6565fb0be0cc104f
products:
  - Marketing
---

# Redeem Voucher (POST)

Redeem a voucher for an advocate or their referred friend.

## Resource


```nolang
/vouchers/$VOUCHER_CODE/redemption
```

Resource Example:


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/vouchers/VC001/redemption
```

## Available Version

59.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Body for POST

### JSON Request to Redeem a Voucher for an Advocate


```nolang
{
  "currencyIsoCode": "Yen",
  "programName": "ReferAFriend",
  "redemptionAmount": "12",
  "memberId": "0lMxx00000001grEAA"
}
```

### JSON Request to Redeem a Voucher for a Referred Friend


```nolang
{
  "currencyIsoCode": "Yen",
  "programName": "ReferAFriend",
  "redemptionAmount": "10",
  "contactId": "003xx000004WkhEAAS"
}
```

## Request Body Properties

### `contactId`

Contact ID of the referred friend for whom the voucher is redeemed.

Type: String. Required only for a referral. Available in version 59.0.

### `currencyIsoCode`

Three-letter ISO 4217 currency code of the monetary currency in which the voucher must be redeemed.

Type: String. Optional. This field is required if your Salesforce org supports multiple currencies. Available in version 59.0.

### `memberId`

Loyalty Program Member ID of the advocate for whom the voucher is redeemed.

Type: String. Required only for an advocate. This field is optional if you provide the membership number of the advocate. Available in version 59.0.

### `membershipNumber`

Unique number of the advocate for whom the voucher is redeemed.

Type: String. Required only for an advocate. This field is optional if you provide the member ID of the advocate. Available in version 59.0.

### `programName`

Name of the referral program to which the voucher belongs.

Type: String. Optional. This field is required when you provide the membership number of the advocate. Available in version 59.0.

### `redemptionAmount`

Amount to be redeemed.

A value isn't required when you want to redeem the complete value of the voucher in a single transaction.

Type: Double. Optional. Available in version 59.0.

## Response Body for POST

[Industries Redeem Voucher](https://developer.salesforce.com/docs/marketing/referral-marketing/responses/connect-responses-industries-redeem-voucher-output.md)

