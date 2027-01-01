---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e26b71d96f159ad08f5738275918d2f4276b896ed8597bef293d29e42e8acc94
title: Considerations for Adding Product Variations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_product_variation_important_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_product_variation_important_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6012a9a38b68608e30c7f90d011eda666ccb80f7106f51c622388eafd94a062
description: Keep these considerations in mind for product variations when managing and selling assets.
products:
  - Revenue Cloud
release: "264"
---
# Considerations for Adding Product Variations

Keep these considerations in mind for product variations when managing and selling assets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

- Variation parent and child products don’t support dynamic attributes, but you can have a combination of variation products and configurable product line items in a sales transaction.
- You can include product variations as part of static bundles, but not configurable bundles.
- The Change action isn’t available on amendment, renewal, or cancellation orders.
- The Change action isn’t available on bundle components.
- The Change action isn’t available for ramped groups.
- The Change action isn’t available on supplemental order items.
- You can’t swap an asset for a variation product by using the UI. The alternative is to use the swap API.