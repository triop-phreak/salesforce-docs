---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 565a4a102157db5847a3bbdcbe70eaf44c0ffd926e9d0183312ecda139a37aec
title: Token Commitment Drawdown Use Cases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/um_token_committment_drawdown_use_cases.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.um_token_committment_drawdown_use_cases.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3475d71d004c6721f0dc50f31de59be60f1b68d1023daf7c83b50e3dd75e664
description: The relationship between commitments and anchors, and how their consumption is processed varies depending on the binding target and the number of active products.
products:
  - Revenue Cloud
release: "264"
---
# Token Commitment Drawdown Use Cases

The relationship between commitments and anchors, and how their consumption is processed varies depending on the binding target and the number of active products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Billing license</a></td></tr></tbody></table>

## One Commit to One Anchor

A customer has a token commitment bound directly to an anchor product.

- If the commitment is active and unexhausted, the consumption process draws directly from the committed tokens.
- If the commitment is active but exhausted, the consumption process applies the rate available for the anchor product or the commit rate, as specified in the commitment policy.

## One Commitment to Multiple Anchors

A customer buys a token commitment product and binds it to an account. The account has multiple assets (Asset A, Asset B, and Asset C) pooling their usage.

- If the commitment is active and unexhausted, the consumption process draws directly from the committed tokens. However, because multiple assets are associated with the same product, they’re sorted in ascending order by their Asset Billing End Date.
- If the commitment is active but exhausted, the consumption process applies the rate available for the anchor product or the commit rate, as specified in the commitment policy.
- If there’s a conflict between end dates, the asset with the highest resource rate draws down first to minimize the overall cost of overages.