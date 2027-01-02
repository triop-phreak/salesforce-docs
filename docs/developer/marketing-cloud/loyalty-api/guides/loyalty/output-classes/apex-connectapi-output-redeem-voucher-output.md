---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 895b69293b2bfed2f155072d5bbc74793e8cd00e09ab220e5f2980c32a9c2a1e
title: ConnectApi.RedeemVoucherOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/output-classes/apex-connectapi-output-redeem-voucher-output.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-connectapi-output-redeem-voucher-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b18d4da10e670bf17e19e240f62d6fa33d284f490b6f594a5521d824de48c1f9
products:
  - Loyalty Management
---

# ConnectApi.RedeemVoucherOutput

Output representation of a voucher redemption.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`remainingAmount`|Double|The voucher value after redemption.|53.0|
|`currencyIsoCode`|String|. Three-letter ISO 4217 currency code of the remaining voucher value.|56.0|

**Note:** If the complete value of the voucher is redeemed, the remaining amount is zero.

**Note:** If `multicurrency` isn’t enabled, the currency code is set to the default currency code of an org.

