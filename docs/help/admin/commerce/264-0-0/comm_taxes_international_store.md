---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e05bbd419081c0386fe65e4aead2e296de8d706a1aaa813f1578e80f3333ef45
title: Configure Tax Settings for a Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_taxes_international_store.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_taxes_international_store.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7becbc49ab05d8ab8472da33dd6fde3d83780e91632fb0c1ae556fa8e1e6bfdc
description: Configure tax settings for a B2B store.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Configure Tax Settings for a Store

Configure tax settings for a B2B store.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

These steps assume that you’ve already created a B2B store using the B2B store template. See step two in [Set Up Commerce](https://help.salesforce.com/s/articleView?id=commerce.comm_quick_start.htm&release=264.0.0&type=5 "Use the automated and guided assistant to configure your Salesforce org for Commerce and create an online store. Preview and polish the store before going live.").

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Select **Settings** | **Checkout**.
3. Click **Taxes**.
4. Under Tax Type, select Net or Gross.
    
    For net, the product price doesn’t include the tax. For gross, the product price includes the tax.

If your store is using gross taxes, you can use the Salesforce tax solution. See [Manual Salesforce Tax Solution](https://help.salesforce.com/s/articleView?id=commerce.comm_salesforce_tax_solution.htm&release=264.0.0&type=5 "You can set up taxes for your B2B store by using the manual Salesforce tax solution. The manual tax solution is available only with a custom checkout configuration. Configure tax rates and tax treatments and assign them to the store’s tax policy."). If your store is using net taxes, or you want to use a third-party tax solution, see [Add a Tax Calculation Service for Custom Checkout](https://help.salesforce.com/s/articleView?id=commerce.comm_set_up_tax.htm&release=264.0.0&type=5 "A tax calculation service determines how much your customers pay in taxes based on their location. You can set up the Salesforce Tax Solution or use a third-party tax calculation service for your B2B store.").