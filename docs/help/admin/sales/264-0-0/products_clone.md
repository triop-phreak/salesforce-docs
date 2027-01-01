---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0134ccf9d9f3daed473b5f594e86c3dd30b0e729a2220d4c0ea872b3e1311fa
title: Considerations for Cloning Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/products_clone.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.products_clone.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4fdae2748c994ebb4e55d9821f2a4a0ce5ebe7fb3415a84cc2a97b6e3905f78a
description: If you’re an admin or a sales operations manager, you can clone a product to quickly create another product with the same information and price book entries. Consider key points before you clone a product.
products:
  - Sales Cloud
release: "264"
---
# Considerations for Cloning Products

If you’re an admin or a sales operations manager, you can clone a product to quickly create another product with the same information and price book entries. Consider key points before you clone a product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

When you clone a product:

- Price book entries in price books that you don’t have sharing access to aren’t created.
- If you have read-only access to a field, the value of that field isn’t carried over to the cloned record.