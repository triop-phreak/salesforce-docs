---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc09243bf8a791c55fd35201bfa8e5d3b8ae66e979c34c6640c6d3bc8cfa7df8
title: Advanced Pricing for B2B Commerce Powered by Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_advanced_pricing_for_commerce_stores.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_advanced_pricing_for_commerce_stores.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a184b9edbb5c133610ac327b81b35b82e7ecc52bd3e135c27af2992842caf7ed
description: Advanced Pricing for Commerce Powered by Revenue Cloud is required in order to use complex or advanced B2B Commerce features.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Advanced Pricing for B2B Commerce Powered by Revenue Cloud

Advanced Pricing for Commerce Powered by Revenue Cloud is required in order to use complex or advanced B2B Commerce features.

- Subscriptions: Sell subscription products and manage pricing configurations to charge buyers on a defined schedule. See [Subscription Products and Pricing for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_subscriptions_intro.htm&language=en_US).
- Configurable products and bundles: Calculate prices for configurable products and bundles based on the specific configuration chosen by the buyer. See [Configurable Products and Bundles for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_product_configurator.htm&language=en_US).
- Context definition extension: Customize pricing rules by integrating custom Account and Product attributes. See [Use Custom Fields in B2B Pricing Procedure](https://help.salesforce.com/s/articleView?id=commerce.comm_pricing_context_extension.htm&language=en_US).

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Advanced Pricing for Commerce uses Revenue Cloud’s Salesforce Pricing. Advanced Pricing is included in orgs with either a Commerce Growth or a Commerce Advanced license, along with a Revenue Cloud Advanced license. To purchase these licenses, contact your Salesforce account representative. For foundational concepts and detailed setup of pricing components, such as Pricing Recipes and Pricing Procedures, see [Salesforce Pricing](https://help.salesforce.com/s/articleView?id=ind.pricing_salesforce_pricing.htm&language=en_US).

Advanced Pricing builds on standard Commerce pricing; it doesn’t replace standard pricing. When using Advanced Pricing, you create and maintain price books just as you would for standard pricing. Advanced Pricing adds the Salesforce Pricing engine on top of your standard pricing setup to unlock more complex pricing capabilities. For standard pricing strategies and procedures, see [Standard Pricing for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_commerce_pricebooks.htm&language=en_US). To compare standard and advanced pricing, see [Pricing for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_pricebooks.htm&release=264.0.0&type=5 "B2B Commerce offers two pricing models: standard pricing and advanced pricing. Advanced pricing doesn’t replace standard pricing. Instead, advanced pricing adds capabilities to standard pricing. If you use advanced pricing, you set up price books just as you do for standard pricing. When you enable advanced pricing, it’s enabled for all stores in your org. Compare the two approaches to choose the model that best fits your store's pricing needs.").

If your org uses both Revenue Cloud and Commerce, see [Considerations for Working with Multiple Pricing Recipes in B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_multiple_pricing_recipes_considerations.htm&release=264.0.0&type=5 "If your org uses both Revenue Cloud and B2B Commerce, you likely have a Revenue Cloud default pricing recipe and a B2B Commerce default recipe. Note these considerations when managing multiple pricing recipes.").

- **[Advanced Pricing Objects](https://help.salesforce.com/s/articleView?id=commerce.comm_advanced_pricing_objects.htm&release=264.0.0&type=5)**  
    Salesforce Pricing calculates a product’s net price from a set of connected objects. These objects come from Revenue Cloud’s Salesforce Pricing.
- **[Configure Advanced Pricing for Commerce in Your B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_enable_commerce_pricing_elements_in_your_b2b_or_d2c_store.htm&release=264.0.0&type=5)**  
    Configure Advanced Pricing powered by Revenue Cloud in order to use several Commerce features, including subscriptions and product configurator.
- **[Refresh B2B Store Pricing Decision Tables](https://help.salesforce.com/s/articleView?id=commerce.comm_refresh_your_b2b_or_d2c_store_pricing_decision_table.htm&release=264.0.0&type=5)**  
    To ensure accurate price calculations, map your price records to the correct pricing logic. Use the table to identify which Decision Table handles each pricing component type and when you should refresh each component type.
- **[Considerations for Working with Multiple Pricing Recipes in B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_multiple_pricing_recipes_considerations.htm&release=264.0.0&type=5)**  
    If your org uses both Revenue Cloud and B2B Commerce, you likely have a Revenue Cloud default pricing recipe and a B2B Commerce default recipe. Note these considerations when managing multiple pricing recipes.
- **[Extend Advanced Pricing for Your B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_customize_advanced_pricing.htm&release=264.0.0&type=5)**  
    After you set up Advanced Pricing, extend it to fit your store’s pricing logic. Use pricing procedure plans to run more complex pricing flows, and use custom fields to bring your own Account and Product attributes into pricing.
- **[Contract-Based Pricing for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_contract_based_pricing.htm&release=264.0.0&type=5)**  
    Create custom pricing contracts to offer negotiated prices to buyers. Override standard prices with contract pricing for selected products, so buyers automatically see their agreed rates across the store pages. Use this feature to manage complex pricing scenarios where different customers receive different prices.

#### See Also

- [Salesforce Pricing](https://help.salesforce.com/s/articleView?id=ind.pricing_salesforce_pricing.htm&language=en_US)
- [Considerations for Using Commerce Subscriptions](https://help.salesforce.com/s/articleView?id=commerce.comm_subscriptions_considerations.htm&language=en_US)