---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b2fadb0c0e4c2efb6909c00ae5ee0fc18689d3807df1ada5042b275cf938a27
title: Redeem Voucher Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/requests/connect-requests-industries-redeem-voucher-input.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/connect-requests-industries-redeem-voucher-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab92e0cd27e3da142df82538f1cfa257fcb0603d8b81b74ac180e02555670932
products:
  - Marketing
---

# Redeem Voucher Input

Input representation of the request to redeem a voucher for an advocate or their referred friend.

## JSON Request to Redeem a Voucher for an Advocate


```nolang
{
  "currencyIsoCode": "Yen",
  "programName": "ReferAFriend",
  "redemptionAmount": "12",
  "memberId": "0lMxx00000001grEAA"
}
```

## JSON Request to Redeem a Voucher for a Referred Friend


```nolang
{
  "currencyIsoCode": "Yen",
  "programName": "ReferAFriend",
  "redemptionAmount": "10",
  "contactId": "003xx000004WkhEAAS"
}
```

## Properties

### `contactId`

**Type:** String

**Description:** Contact ID of the referred friend for whom the voucher is redeemed.

**Required or Optional:** Required only for a referral.

**Available Version:** 59.0

### `currencyIsoCode`

**Type:** String

**Description:** Three-letter ISO 4217 currency code of the monetary currency in which the voucher must be redeemed.

**Required or Optional:** Optional. This field is required if your Salesforce org supports multiple currencies.

**Available Version:** 59.0

### `memberId`

**Type:** String

**Description:** Loyalty Program Member ID of the advocate for whom the voucher is redeemed.

**Required or Optional:** Required only for an advocate. This field is optional if you provide the membership number of the advocate.

**Available Version:** 59.0

### `membershipNumber`

**Type:** String

**Description:** Unique number of the advocate for whom the voucher is redeemed.

**Required or Optional:** Required only for an advocate. This field is optional if you provide the member ID of the advocate.

**Available Version:** 59.0

### `programName`

**Type:** String

**Description:** Name of the referral program to which the voucher belongs.

**Required or Optional:** Optional. This field is required when you provide the membership number of the advocate.

**Available Version:** 59.0

### `redemptionAmount`

**Type:** Double

**Description:** Amount to be redeemed. A value isn't required when you want to redeem the complete value of the voucher in a single transaction.

**Required or Optional:** Optional

**Available Version:** 59.0

