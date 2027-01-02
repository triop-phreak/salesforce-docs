---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 382d9da91fc7c57e3c8141a302abf00eb2cb84dc81e76a0de32f4844cc3dad92
title: ConnectApi.RedeemVoucherInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/input-classes/apex-connectapi-input-redeem-voucher.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-connectapi-input-redeem-voucher.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf31b6cdc89c4932e0ab8faa9079ea8712a2428cfeed9e77339d5381eca739e4
products:
  - Loyalty Management
---

# ConnectApi.RedeemVoucherInput

Input representation to redeem amount from a voucher.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`currencyIsoCode`|String|Three-letter ISO 4217 currency code of the monetary currency in which the voucher is redeemed.|Optional|55.0|
|`redeemAmount`|Double|The value of the voucher to be redeemed. Specify this amount when the associated voucher definition is partially redeemable and is of the type Fixed Value.|Optional|53.0|

