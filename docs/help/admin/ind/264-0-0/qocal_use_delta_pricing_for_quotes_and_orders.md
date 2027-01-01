---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93e356b39c53d2fa6560a2d2b77015e2b84e586df12abefba28da7ff07210e10
title: Set Up Delta Pricing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_use_delta_pricing_for_quotes_and_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_use_delta_pricing_for_quotes_and_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da76fef3c3764d5b34137e73efcac3334cefaeccf4063232a98ea0001d5e7731
description: Improve large transaction performance by enabling Delta Pricing to recalculate only modified quote or order lines and their dependencies.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Delta Pricing

Improve large transaction performance by enabling Delta Pricing to recalculate only modified quote or order lines and their dependencies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

Delta Pricing optimizes performance by recalculating only modified quote or order lines and their dependent lines rather than the entire transaction. This background process requires no at run time user interface changes. The system applies Delta Pricing automatically to transaction updates that lack validation errors and follow a successful previous pricing run. If the transaction fails to meet these criteria, the system performs a full repricing.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Turn off Dual Persistence mode before you use Delta Pricing, as these features are incompatible.

1. From Setup, in the Quick Find box, search for and select Revenue Settings.
2. Turn on Delta Pricing for Quotes and Orders.