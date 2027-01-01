---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9cafffe5a3e2fd0f88b6942a3089ab34655a16cee90d9cd85c792f851294926a
title: Add a Third-Party Custom Pricing Service Provider
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_add_third_party_pricing_provider.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_add_third_party_pricing_provider.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da54c517d6c6d114ef1540f26c40c53778a7ff6f7b16001e30c64c978f9b0601
description: You can optionally integrate a third-party service for pricing in B2B stores by using AppExchange packages.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Add a Third-Party Custom Pricing Service Provider

You can optionally integrate a third-party service for pricing in B2B stores by using AppExchange packages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

To integrate a third-party service by using AppExchange, see the examples in GitHub.

- [Reference Implementations for B2B Commerce](https://github.com/forcedotcom/commerce-on-lightning/tree/main-2/examples/b2b/checkout/integrations)

To set up an integration, see [B2B Commerce Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.b2b_b2c_comm_dev.meta/b2b_b2c_comm_dev/b2b_b2c_comm_dev_guide.htm).

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Select **Settings** | **Store**.
3. Click the **Price Check** tab to select a custom provider.

#### See Also

- [Set Up Pricing for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_set_up_pricing.htm&release=264.0.0&type=5 "Select a price book and a pricing strategy. Physical products require a price book entry without a Product Selling Model (PSM) to show pricing on category and search pages. If a product only has a PSM with no base price, the price doesn’t show on the search or category pages.")