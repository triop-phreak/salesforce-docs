---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec95d5fed5d70c1f39689570a9b4e8467808599d759197c8557fb69e31946e03
title: Preserve Original Asset Prices for MACD in Enterprise Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_preserve_original_asset_prices_for_macd_in_esm.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_preserve_original_asset_prices_for_macd_in_esm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ad13d6477cb33c59f8c0a2148b3dabeaaff769628a7622a0deb65aa799d690e
description: Retain the original negotiated price of an asset during Move, Add, Change, and Delete (MACD) operations in Enterprise Sales Management (ESM).
products:
  - Communications
release: "264"
---
# Preserve Original Asset Prices for MACD in Enterprise Sales Management

Retain the original negotiated price of an asset during Move, Add, Change, and Delete (MACD) operations in Enterprise Sales Management (ESM).

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions, where Standard Cart APIs are enabled.</td></tr></tbody></table>

To maintain performance across large multi-site quotes, ESM restricts repricing triggers via Industries CPQ. The calculation engine triggers only when you modify price-impacting attributes. Editing non-pricing attributes doesn’t impact the asset price or trigger a recalculation.

Industries CPQ uses Attribute-Based Pricing to determine if a change triggers a price recalculation.

- Retain Price – If an attribute isn't defined in the pricing matrix, Industries CPQ treats it as non-price impacting, and preserves the original asset price, including manual overrides.
- Trigger Recalculation – If a specific Product/Attribute combination is defined in the matrix, Industries CPQ recalculates the price based on the new value.

For example, a sales rep manages a contract for Business Internet.

- The rep changes the installation date. Because this is a non-pricing attribute omitted from the calculation matrix, the negotiated price of $50 remains the same.
- The rep changes the bandwidth from 100 Mbps to 500 Mbps. Because this is a price-impacting attribute in the calculation matrix, the system recalculates the price to the current catalog rate of $90.

Exclusively with Classic APIs, ESM maintains fixed asset prices during MACD when Action\_\_c is set to Existing. This setting prevents automatic repricing and ensures consistent totals; however, updating the action to Change triggers standard repricing. See [Maintain Asset Price during MACD Operations](https://help.salesforce.com/s/articleView?id=ind.comms_maintain_asset_price_during_macd_operations.htm&language=en_US).

#### See Also

- [Retain Original Price During MACD Operation](https://help.salesforce.com/s/articleView?id=ind.comms_retain_original_price_during_macd_operation.htm&language=en_US)
- [Attribute-Based Pricing](https://help.salesforce.com/s/articleView?id=ind.comms_attribute_based_pricing.htm&language=en_US)