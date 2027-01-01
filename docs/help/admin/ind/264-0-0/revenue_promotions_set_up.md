---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b3812ae512a6b79f18640c0905ab8f7d7f8206e5a87695f5813c0e91b8b9640
title: Set Up Promotions in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/revenue_promotions_set_up.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_set_up.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a1689596c9c27fba5062650c2ed3fbf1e44826eb69708f2c7006c73fb5e7cb4
description: Turn on Promotions for Transactions so your pricing designers can create promotions and your sales reps, partners, and customers can apply them to transactions. Complete these steps in order.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Promotions in Revenue Cloud

Turn on Promotions for Transactions so your pricing designers can create promotions and your sales reps, partners, and customers can apply them to transactions. Complete these steps in order.

1. **[Turn on Global Promotions Management](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_turn_on_gpm_and_pcm.htm&release=264.0.0&type=5)**  
    Turn on Global Promotions Management to automate the process of applying promotions to eligible customers. To ensure bundle-based promotions are eligible for promotions, you must also turn on Product Catalog Management under this preference.
2. **[Create a Rule Library for Promotions in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_create_rule_library.htm&release=264.0.0&type=5)**  
    A rule library maps context definition tags to the fields used to define promotions and eligibility criteria. Create a rule library for your pricing designers to use when they create promotions.
3. **[Configure Your Pricing Procedure for Promotions in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_customize_pricing_procedure.htm&release=264.0.0&type=5)**  
    Add the Promotion Execution element to your default transaction pricing procedure to apply promotion-related discounts during price calculation.
4. **[Modify Configurator Flows to Show Promotions in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_modify_configurator_flows.htm&release=264.0.0&type=5)**  
    Flows control the ability to see and apply eligible promotions. Modify each configurator flow that you use.
5. **[Supported Customizations](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_supported_customization.htm&release=264.0.0&type=5)**  
    Optionally customize promotion eligibility and visibility. Set up channels so designers can show promotions based on sales channels, or customize Product Discovery to show promotions based on transaction currency instead of account currency.
6. **[Show Promotions Based on Transaction Currency in Multicurrency Orgs](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_transaction_currency.htm&release=264.0.0&type=5)**  
    Complete this optional setup to show promotions based on the transaction's currency. By default, when you use multiple currencies in Salesforce, the Browse Catalogs window shows promotions based on the currency of the account associated with the transaction.