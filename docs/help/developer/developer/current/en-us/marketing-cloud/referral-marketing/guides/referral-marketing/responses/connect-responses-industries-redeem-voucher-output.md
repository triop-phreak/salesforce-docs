---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0230cce2b074adef166b239d8cddc10e75f8968095b4dd2b53344ea9038acf71
title: Redeem Voucher
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/responses/connect-responses-industries-redeem-voucher-output.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/connect-responses-industries-redeem-voucher-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 82bdd3f9eaa1912618d92128fc934718775502ad8311169c75d4845b4025b658
products:
  - Marketing
---

# Redeem Voucher

Output representation of the details of a redeemed voucher.

## JSON Example


```nolang
{
   "currencyIsoCode":"Yen",
   "remainingAmount":"10.0"
}
```

## Properties

### `currencyIsoCode`

**Type:** String

**Description:** Three-letter ISO 4217 currency code of the monetary currency of the voucher's remaining amount.

**Filter Group and Version:** Small, 59.0

**Available Version:** 59.0

### `remainingAmount`

**Type:** Double

**Description:** Amount remaining after partial redemption. If the complete value of the voucher is redeemed, the remaining amount is zero.

**Filter Group and Version:** Small, 59.0

**Available Version:** 59.0

