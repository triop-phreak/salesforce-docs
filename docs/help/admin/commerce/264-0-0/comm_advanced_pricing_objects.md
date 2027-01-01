---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a699343ec58d67e34583d0108cf8633f1becc96cd5218a5e2d760736f1e9e45e
title: Advanced Pricing Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_advanced_pricing_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_advanced_pricing_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 672592e3950a951e64b130ffea627d75bfe192d2076c5b1bf9f87e0569ef6c8e
description: Salesforce Pricing calculates a product’s net price from a set of connected objects. These objects come from Revenue Cloud’s Salesforce Pricing.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Advanced Pricing Objects

Salesforce Pricing calculates a product’s net price from a set of connected objects. These objects come from Revenue Cloud’s Salesforce Pricing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Follow the link in each object’s description for details.

Pricing procedure

The core engine for pricing calculations. A pricing procedure runs an ordered sequence of steps that computes a product’s final net price, pulling data from decision tables, formulas, and custom objects. See [Build Your Pricing Procedures Using Salesforce Pricing](https://help.salesforce.com/s/articleView?id=ind.pricing_pricing_procedures.htm&language=en_US).

Pricing element

Each element is one step in the pricing procedure. When the pricing procedure runs, most elements query their decision tables based on input parameters to retrieve pricing rules and values; other elements perform formula calculations or map context tags. See [Understand Pricing Elements](https://help.salesforce.com/s/articleView?id=ind.pricing_understand_pricing_elements.htm&language=en_US).

Decision table

Structures pricing rules in a clear, maintainable, tabular format so you can manage them without hard-coding conditional logic. At run time, a decision table matches your input values to a row and returns that row’s output. See [Decision Tables](https://help.salesforce.com/s/articleView?id=ind.pricing_create_or_use_predefined_lookup_tables.htm&language=en_US).

Pricing recipe

Groups the decision tables that serve as the data source for your pricing, and provides one place to configure how those tables are used within procedures. See [Pricing Recipes Setup](https://help.salesforce.com/s/articleView?id=ind.pricing_pricing_recipes.htm&language=en_US).

Context definition

Holds the information the engine needs to run, and maps that data from your Salesforce objects. For a B2B store, the context definition includes data such as the account, buyer group, product, quantity, currency, and store. The pricing procedure reads its inputs from the context definition and writes calculated values back to the context definition. See [Context Definitions](https://help.salesforce.com/s/articleView?id=ind.pricing_create_context_definitions.htm&language=en_US).

Price adjustment matrix

An element for adjustments that go beyond simple volume discounts, letting you tailor adjustments to context such as customer or product attributes. See [Dynamic Pricing With Price Adjustment Matrix](https://help.salesforce.com/s/articleView?id=ind.pricing_add_the_price_adjustment_matrix_element.htm&language=en_US).

When you turn on Advanced Pricing in your Commerce org, these Commerce-specific objects are available.

- The **Commerce Default Pricing Procedure**, added and activated in your org, and the **CommerceDefaultRecipe** pricing recipe. You can clone and customize the Commerce Default Pricing Procedure.
- A Commerce context definition (`CommerceCartContextDefinition`) that maps the storefront’s account and product data into the pricing context. You can extend it with your own Account and Product attributes. See [Use Custom Fields in B2B Pricing Procedure](https://help.salesforce.com/s/articleView?id=commerce.comm_pricing_context_extension.htm&release=264.0.0&type=5 "Customize pricing rules by integrating custom fields into your pricing procedure. Extend the standard Commerce context definition to add your custom Account and Product attributes, such as Loyalty Status or Product Capacity. Map these attributes to the pricing context so they're available for use in your pricing procedure.").
- Standard Commerce decision tables that the pricing procedure uses, such as Price Book Entries Commerce V2 for the list price, Range Based Adjustments for volume discounts, and Slab Based Adjustments for tier discounts. For the full mapping of decision tables to pricing components, see [Refresh B2B Store Pricing Decision Tables](https://help.salesforce.com/s/articleView?id=commerce.comm_refresh_your_b2b_or_d2c_store_pricing_decision_table.htm&release=264.0.0&type=5 "To ensure accurate price calculations, map your price records to the correct pricing logic. Use the table to identify which Decision Table handles each pricing component type and when you should refresh each component type.").
- Your price books, which remain the product catalog and the source of the base list price. See [Standard Pricing for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_commerce_pricebooks.htm&release=264.0.0&type=5 "To set up standard pricing for your B2B store, configure standard and custom price books and buyer groups. Highlight reduced pricing for customers by configuring a strikethrough price book.").
- Your pricing strategy, which determines which price book applies when a buyer belongs to multiple buyer groups. See [Set Up a Pricing Strategy in a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_priority_pricing.htm&release=264.0.0&type=5 "In a B2B store, a buyer can be a member of multiple buyer groups, or multiple price books can be associated with a buyer group or store. So it’s possible that an individual buyer can have multiple price books assigned to them. When multiple prices are available to a buyer, you can set a pricing strategy to determine which price is shown.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note If your org uses both Revenue Cloud and B2B Commerce, only one pricing recipe can be the org default at a time. B2B pricing procedures use mappings from the default recipe. See [Considerations for Working with Multiple Pricing Recipes in B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_multiple_pricing_recipes_considerations.htm&release=264.0.0&type=5 "If your org uses both Revenue Cloud and B2B Commerce, you likely have a Revenue Cloud default pricing recipe and a B2B Commerce default recipe. Note these considerations when managing multiple pricing recipes.").