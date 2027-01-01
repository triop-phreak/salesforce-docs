---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2413db497d30b69a1779de7dfb707fb0cf4b36cf0d8b884da6397010d4f8a7f8
title: Calculate Pricing Discount for a Commercial Multiroot Quote
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_calculate_pricing_discount.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_calculate_pricing_discount.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0bb9c3f0b3aaa9bb2bfa97bd39b31fd9909dd6bf7d69f1ed6bf2f7c45d8d6ab5
description: Add or remove a product to a commercial quote to calculate the discounted premium for the quote. You can recalculate the premium every time you add or remove products.
products:
  - Insurance
release: "264"
---
# Calculate Pricing Discount for a Commercial Multiroot Quote

Add or remove a product to a commercial quote to calculate the discounted premium for the quote. You can recalculate the premium every time you add or remove products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Insurance Industries managed package.</td></tr></tbody></table>

From the Quote list page, open the quote that you want to modify.

1. On the Insurance Commercial Quote LWC, add or remove products as needed.
    
    - To add products, click **Add Products**, select the products, and then click **Add**.
    - To delete a product, click the **Remove** button to the right of the root product.
    
    Every time you add or remove a root product, the **Rate Now** button appears for all root products.
2. Click the **Rate Now** button to initiate the rating process for each root product.
    
    The premium is repriced after considering the applicable discounts and appears on the page.