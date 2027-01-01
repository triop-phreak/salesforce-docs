---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca4e837ae2e792a965c1c2c734dcca6153b96c93d899852452fbc6451ebe495b
title: Retain Original Asset Pricing During Modifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_comms_retain_original_asset_pricing_during_modifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_retain_original_asset_pricing_during_modifications.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d163f75add1ba1c579de7167bc95cd43410a14a45f3927d682b6cf70e8e65d66
description: Preserve original asset prices during Move, Add, Change, Delete (MACD) operations in Enterprise Sales Management by defining attributes in Industries CPQ. Now, pricing calculations run only when you modify a price-impacting attribute, such as a manual override, applied discount, or quantity change. Updates to non-price attributes no longer trigger automatic repricing. Industries CPQ identifies these attributes via attribute-based pricing. This feature requires Standard Cart APIs to be enabled.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Retain Original Asset Pricing During Modifications

Preserve original asset prices during Move, Add, Change, Delete (MACD) operations in Enterprise Sales Management by defining attributes in Industries CPQ. Now, pricing calculations run only when you modify a price-impacting attribute, such as a manual override, applied discount, or quantity change. Updates to non-price attributes no longer trigger automatic repricing. Industries CPQ identifies these attributes via attribute-based pricing. This feature requires Standard Cart APIs to be enabled.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Enterprise Sales Management and Standard Cart APIs enabled.

#### See Also

- [Salesforce Help: _Preserve Original Asset Prices for MACD in Enterprise Sales Management (Managed Package)_](https://help.salesforce.com/s/articleView?id=ind.comms_preserve_original_asset_prices_for_macd_in_esm.htm&language=en_US)