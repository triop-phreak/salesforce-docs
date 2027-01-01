---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa73683229ed961ea9e930e453930f81f5a95b1fc53be357c985ffd89785f076
title: Anchor Product Drawdowns
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/um_anchor_product_drawdowns.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.um_anchor_product_drawdowns.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4f2405379c50311ea5609ed5acd49e9bed6a1aee353f390492fa3a25c307421
description: An anchor product is the base purchase, such as a basic mobile plan that offers 4,000 text messages. When this anchor product is sold, the initial entitlement of 4,000 text messages is granted and is placed into a child bucket.
products:
  - Revenue Cloud
release: "264"
---
# Anchor Product Drawdowns

An anchor product is the base purchase, such as a basic mobile plan that offers 4,000 text messages. When this anchor product is sold, the initial entitlement of 4,000 text messages is granted and is placed into a child bucket.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Billing license</a></td></tr></tbody></table>

This child bucket is linked to a parent bucket, which serves as an overarching wallet showing the total balance of that resource across the account. When text messages are consumed, Consumption Management deducts the consumed units directly from the anchor's child bucket.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example When a customer purchases a Basic Mobile Plan anchor product that offers 4,000 text messages, the initial entitlement of 4,000 units is granted and placed into a child bucket. As text messages are consumed during the billing cycle, Consumption Management performs a drawdown to deduct the consumed units directly from this child bucket.