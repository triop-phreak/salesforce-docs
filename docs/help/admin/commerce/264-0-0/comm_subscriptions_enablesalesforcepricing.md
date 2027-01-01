---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e225c43b8450c116ba8fdac1aa307be0607386ea2e30ac4304ebf69681f32bd
title: Enable Advanced Pricing and Subscriptions in Your B2B Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_subscriptions_enablesalesforcepricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_subscriptions_enablesalesforcepricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6a46352bd571a9e744ea190490d217582c121d578ac29282bb952a841baadbb
description: Use Advanced Pricing for Commerce Powered by Revenue Cloud to define subscription pricing and bundle pricing. When Commerce Subscriptions and Advanced Pricing are enabled, all products (both subscription and non-subscription) are priced using Advanced Pricing for Commerce Powered by Revenue Cloud.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Enable Advanced Pricing and Subscriptions in Your B2B Store

Use Advanced Pricing for Commerce Powered by Revenue Cloud to define subscription pricing and bundle pricing. When Commerce Subscriptions and Advanced Pricing are enabled, all products (both subscription and non-subscription) are priced using Advanced Pricing for Commerce Powered by Revenue Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Before you can access the Advanced Pricing tab in your store, ensure that CartCalculateAPI (CCA) is enabled for your store. See [Cart Calculate API](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/cart-calculate-api.html).

Watch the video to help you turn on advanced pricing and subscriptions in your B2B Store.

If you can’t watch the video in full screen, open the video on a new tab: [Enable Advanced Pricing and Subscriptions](https://play.vidyard.com/g7R668WTgMNCgEkx9pMy5j).

1. Turn on and configure Advanced Pricing for Commerce Powered by Revenue Cloud. For details, see [Configure Advanced Pricing for Commerce in Your B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_enable_commerce_pricing_elements_in_your_b2b_or_d2c_store.htm&release=264.0.0&type=5 "Configure Advanced Pricing powered by Revenue Cloud in order to use several Commerce features, including subscriptions and product configurator.").
    
    You can't turn on Subscriptions or set the default pricing procedure until the setup finishes.
2. Under Subscription Management, turn on **Subscriptions**. If you don't see the setting enabled, refresh your browser.
    
    If your org supports multiple currencies, under **Pricing Setting**, map the **Currency** field with the `CurrencyIsoCode` context tag.

#### See Also

- [Salesforce Pricing](https://help.salesforce.com/s/articleView?id=ind.pricing_salesforce_pricing.htm&language=en_US)