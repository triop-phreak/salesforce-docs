---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a41a5b5b50919497a6cf302b0cff38d7e8d7ab6f5c8eb5f84b8ee720e532aaf6
title: Rule Levels and Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_rule_levels_and_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_rule_levels_and_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb39b26436e53f40feb34944d0c2b811795ceb089fd7a4802208ae898ffa8a7a
description: "There are two Rules levels: Header-level Rules, and Item-level Rules. There are four Rule types: Availability, Eligibility, Compatibility, and Pricing."
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Rule Levels and Types

There are two Rules levels: Header-level Rules, and Item-level Rules. There are four Rule types: Availability, Eligibility, Compatibility, and Pricing.

- Header-level Rules act on parent objects, such as Opportunity, Order, and Quote.
- Item-level Rules act on line items.

There are four Rule types. Each Rule type has a different action behavior.

- Availability
- Eligibility
- Compatibility, also known as Configuration or Validation
- Pricing

Availability and Eligibility Rules are defined at the header level. Compatibility and Pricing Rules are defined at the item level.

Salesforce Industries Communications, Media, and Energy (CME) supports standard and advanced Rules. Using standard Rules, you might restrict availability of products to customers in specific locations or restrict eligibility of some products based on Account type. Advanced Rules implement a story. They provide the answers to questions such as, “How is each product in a quote priced? Why is this set of products available to this specific customer at this time?” You can use advanced Rules to do the following:

- Compute the pricing for the entire Order.
- Change the processing sequence.
- Add new steps.
- Include branching logic.
- Apply Entity Filters and Rule Actions to each product.

Use advanced Rules in the following situations:

- Compatibility depends on context, for example, recommend free installation for Gold customers.
- Compatibility depends on Product attributes, for example, exclude a service if the Internet speed is less than 100 Mbps.

- **[Availability and Eligibility Rules](https://help.salesforce.com/s/articleView?id=ind.comms_availability_and_eligibility_rules.htm&release=264.0.0&type=5)**  
    Availability and eligibility rules provide the ability to show or hide products based on location, account attributes, and other related information. The rules determine if a customer can obtain specific products and ensure that only the appropriate offers or products are displayed to the customer. The rules provide the ability to show or hide objects based on location, account attributes, and other related information.
- **[Compatibility Rules](https://help.salesforce.com/s/articleView?id=ind.comms_compatibility_rules.htm&release=264.0.0&type=5)**  
    Compatibility rules are also known as configuration rules or validation rules. Compatibility rules determine if a product combination is valid. Using compatibility rules, you can define that, when a product is added to the cart, related products are added with it. You can also automatically add, automatically remove, or recommend products based on other products in the cart.
- **[Pricing Rules](https://help.salesforce.com/s/articleView?id=ind.comms_pricing_rules.htm&release=264.0.0&type=5)**  
    Pricing rules determine the price of the products in the cart. They use calculation procedures to calculate the appropriate prices and apply discounts. When you create a pricing rule, you specify a calculation procedure as the rule action.