---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9043d639dd8ef7ba201e0bce5bd8d24d522043bd145af3db457e2551214197e3
title: Pack Product Drawdowns
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/um_pack_product_drawdowns.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.um_pack_product_drawdowns.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8a359c4459fff791055986b9f80ee0a71a71dbb743339cae8fdb0c98d750813
description: Pack products are add-ons purchases that supplement an existing anchor product, such as adding a temporary international roaming pack or extra data.
products:
  - Revenue Cloud
release: "264"
---
# Pack Product Drawdowns

Pack products are add-ons purchases that supplement an existing anchor product, such as adding a temporary international roaming pack or extra data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Billing license</a></td></tr></tbody></table>

When a pack is added, it doesn’t overwrite the anchor product. Instead, Consumption Management creates a child bucket for the pack's specific grants. This new child bucket accumulates into the same parent bucket as the anchor product. The parent bucket now reflects the combined total of both the anchor and the pack.

In this instance, the parent bucket now has multiple child buckets to choose from. Therefore, Consumption Management uses the Drawdown Order you specified to decide the bucket to deduct the consumption from first.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example A customer determines during an existing plan cycle that their anchor plan's 4,000 text messages are insufficient and purchases a temporary add-on pack for 2,000 additional units. Consumption Management creates a second child bucket for the new grant, linking it to the anchor’s parent bucket with a total aggregated balance of 6,000 units. As the add-on pack is set to expire at the end of the week, the default Expiring First drawdown order ensures that usage is deducted from the 2,000-message pack first.