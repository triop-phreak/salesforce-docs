---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b9f01eb4996879830a73928918e412ed8e71a7c82b87541c97550cdcde2bce8
title: Visual Merchandising in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_visual_merchandising.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_visual_merchandising.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 960742d4ccaa20a3569232c462212263cb658a58b7bb988ad8bf61afaf79fe25
description: In Business Manager, the Visual Merchandising workspace is the central place to complete your merchandising activities. Drive customer engagement and sales with the merchandising capabilities of the platform from this workspace. Find Visual Merchandising in your Merchant Tools left navigation, under Products and Catalogs.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Visual Merchandising in B2C Commerce

In Business Manager, the Visual Merchandising workspace is the central place to complete your merchandising activities. Drive customer engagement and sales with the merchandising capabilities of the platform from this workspace. Find Visual Merchandising in your Merchant Tools left navigation, under Products and Catalogs.

With access to the Visual Merchandising workspace, complete many tasks right from the main page.

- Manage categories. Start typing and see product categories based on how the search index shows them on the storefront.
- Select your locale, and search keywords to view results and create rules for that keyword.
- Assign products and category positions.
- Manipulate products using the product cards, such as pin to top, unassign products, and view variations. Select more than one product card and complete these tasks as bulk actions.
- Create boost and bury rules based on product attributes.
- Modify preferences, such as rule attributes, manage ranking rules across the storefront, and configure the product card.

Do some of the Visual Merchandising tasks declaratively or with the B2C Merchant Agent:

  
| Feature | Merchant Agent Option | Declarative Option |
| --- | --- | --- |
| Boost and bury rules for products | Create and modify product ranking rules using natural language. See [Create Boost and Bury Rules with the B2C Merchant Agent](https://help.salesforce.com/s/articleView?id=cc.b2c_create_boost_bury_merchant_agent.htm&language=en_US). | Influence product ranking in keyword search and category results while preserving standard relevance and sorting logic. See [Boost and Bury Rules for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_boost_and_bury_rules.htm&language=en_US). |
| Sort products in a category | Control product display order, for example, putting high-availability items before other products. See [Create a Sort Rule with the B2C Merchant Agent](https://help.salesforce.com/s/articleView?id=cc.b2c_create_sort_rule_merchant_agent.htm&language=en_US). | Learn how boost and bury rules work with the existing sort rules. When boost and bury is active, it influences ranking by modifying the values of the text\_relevance and category\_position sort attributes. All other sort attributes remain unchanged. See [Boost and Bury Rules for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_boost_and_bury_rules.htm&language=en_US). |
| Add products to a category | Automate product assignment based on attributes, such as brand or product type. See [Add Products to a Category with the B2C Merchant Agent](https://help.salesforce.com/s/articleView?id=cc.b2c_add_products_category_merchant_agent.htm&language=en_US). | Control Product Position in Categories. Control the order that products appear within a category to highlight the most relevant or promoted items. See [Control Product Position in Categories](https://help.salesforce.com/s/articleView?id=cc.b2c_vm_control_product_displays.htm&language=en_US). |

- **[Prerequisites for Visual Merchandising](https://help.salesforce.com/s/articleView?id=cc.b2c_visual_merchandising_prerequisites.htm&release=264.0.0&type=5)**  
    Ensure that users have the necessary permissions to use B2C Commerce Visual Merchandising.
- **[Complete Visual Merchandising Tasks Declaratively](https://help.salesforce.com/s/articleView?id=cc.b2c_visual_merchandising_declarative_tasks.htm&release=264.0.0&type=5)**  
    To complete B2C Commerce Visual Merchandising tasks, see the following topics.
- **[Product Appearance on Product List and Search Pages](https://help.salesforce.com/s/articleView?id=cc.b2c_vm_control_product_displays.htm&release=264.0.0&type=5)**  
    Use the Visual Merchandising workspace to show B2C Commerce shoppers the most relevant products, promote specific items, and drive sales for seasonal merchandise. The workspace is the central location to manage products across product pages and search results. You can also customize the information and images shown on product cards, and select a locale to customize search results for shoppers.
- **[Control Category Slicing and Product Variations in Visual Merchandising](https://help.salesforce.com/s/articleView?id=cc.b2c_vm_category_slicing_variations.htm&release=264.0.0&type=5)**  
    The B2C Commerce Visual Merchandising workspace is the central location to control category-level slicing and view all product variants within a category. Manage slicing and product variations right from a product card.
- **[Complete Visual Merchandising Tasks with the B2C Merchant Agent](https://help.salesforce.com/s/articleView?id=cc.b2c_visual_merchandising_merchant_agent_tasks.htm&release=264.0.0&type=5)**  
    Create boost or bury rules, sort categories, and add products to categories using natural language prompts. Describe the desired outcome and the agent creates the rule.