---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0be723d0d0ce3f0a5bbce02174918878069c17ed09d2179f59265d745dae920b
title: Considerations for Removing a Product from a Price Book
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/deleting_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.deleting_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa91c07e390b0cf2e3978215433a0b06a0cd6457bb5af6c41a14257b92513105
description: Before you remove a product from a price book, consider a few key points.
products:
  - Sales Cloud
release: "264"
---
# Considerations for Removing a Product from a Price Book

Before you remove a product from a price book, consider a few key points.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Products and price books available in: both Salesforce Classic and Lightning Experience</td><td class="slds-cell-wrap" style="vertical-align:top;">Quotes available in Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Products and price books available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td><td class="slds-cell-wrap" style="vertical-align:top;">Quotes available in: <strong>Performance</strong> and <strong>Developer</strong> Editions and in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Sales Cloud</td></tr></tbody></table>

- If you remove a product from a price book, all related price book entries are removed.
- If you restore the product from the Recycle Bin, any related price book entries are restored with it.
- If opportunities, quotes, service contracts, or contract line items are associated with a product, you can’t remove the product.
- You can’t remove a product that’s used on an opportunity or quote. If you try to remove it, Salesforce displays a list of the opportunities and quotes. That way, you can remove the product from those opportunities and quotes and try again. If you don’t want to remove the product from all opportunities and quotes, you can deactivate (recommended) or archive the product. See [Considerations for Removing Products and Price Books](https://help.salesforce.com/s/articleView?id=sales.products_del.htm&release=264.0.0&type=5 "Review these considerations before removing a product or a price book.").