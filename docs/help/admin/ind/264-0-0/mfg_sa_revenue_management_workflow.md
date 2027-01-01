---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55b081de9ed580774eae2064fe6d11833fa95f8ea480a796b67783c9f8dee872
title: Workflow to Set Up Revenue Management Features for Sales Agreements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_sa_revenue_management_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_sa_revenue_management_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a72e24fdeef6cd1fafc745e07e23f4600534ede81a87fe01dcf581fed0c47e43
description: Set up and configure revenue management features for sales agreements to help key account managers quickly add products to sales agreements from product catalogs, get rules-driven prices, and configure product attributes. Assign the required permissions, and implement the necessary Revenue Cloud features.
products:
  - Manufacturing
release: "264"
---
# Workflow to Set Up Revenue Management Features for Sales Agreements

Set up and configure revenue management features for sales agreements to help key account managers quickly add products to sales agreements from product catalogs, get rules-driven prices, and configure product attributes. Assign the required permissions, and implement the necessary Revenue Cloud features.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Set Up Sales Agreement Foundations

Set up and configure Sales Agreement Foundations to control actuals calculation, metrics, renewal, approval, and other key features for sales agreements. Sales Agreement Foundations configurations apply to revenue management features for sales agreements.

See [Sales Agreements Foundations Setup](https://help.salesforce.com/s/articleView?id=ind.mfg_sa_configure_core_features.htm&type=5&language=en_US).

## Assign Users Permissions

Assign users permissions for Sales Agreements, Salesforce Pricing, Product Catalog Management, Product Configurator, Context Service, and Revenue Management Features for Sales Agreements based on users' roles.

See [Sales Agreements Permissions](https://help.salesforce.com/s/articleView?id=ind.mfg_sa_permissions.htm&type=5&language=en_US).

## Enable the Required Features

To use the revenue management features for sales agreements, turn on these features in Setup.

- Sales Agreement Foundations from the Sales Agreements page in Setup to give users the ability to manage their run-rate business by using sales agreements.
- Revenue Management Features for Sales Agreements from the Sales Agreement page in Setup to give users the ability to add products from product catalogs, generate rules-driven prices, and configure products.
- Quotes from the Quote Settings in Setup to give users access to create and manage quotes.
- Orders from the Order Settings in Setup to give users access to create and manage orders. Also, turn on the Enable Negative Quantity, Enable Zero Quantity, and Enable Enhanced Commerce Orders settings.
- Revenue Cloud Features from the Revenue Settings in Setup to give users access to Revenue Cloud features.
- Salesforce Pricing from the Salesforce Pricing Settings page in Setup to grant users access to pricing features.
- Instant Pricing from the Revenue Settings in Setup to immediately recalculate prices every time a product configuration changes.
- Product Configurator from the Revenue Settings in Setup to give users the ability to configure products by using a product configurator.
- Context Definitions from the Context Service Settings page in Setup to give users the ability to use pricing data efficiently across applications.

Make sure that the New Order Save Behavior release update is enabled in the Release Updates page of Setup.

## Set Up and Configure Product Catalog Management

To help product designers and catalog managers craft a robust, extensible product portfolio, set up Product Catalog Management. Product designers and catalog managers can build a product portfolio by organizing products in catalogs and categories, defining and applying product attributes, and designing rules to customize the qualified products for different customers.

See [Product Catalog Management Setup for Sales Agreements](https://help.salesforce.com/s/articleView?id=ind.mfg_sa_product_catalog_steps.htm&type=5&language=en_US).

## Set Up and Configure Salesforce Pricing

To give pricing teams greater control of product pricing and discount processes, set up Salesforce Pricing. Pricing teams can establish comprehensive rules for pricing products, define condition-based price adjustments, and get visibility into every step of the pricing process. Key account managers can drive more run-rate business by getting rules-driven prices for products in sales agreements and getting insights into pricing steps.

See [Pricing Features Setup for Sales Agreements](https://help.salesforce.com/s/articleView?id=ind.mfg_sa_pricing_steps.htm&type=5&language=en_US).

## Set Up and Configure Product Catalog Management

To help key account managers easily find and add products from catalogs to sales agreements, set up Product Catalog Management. Product Catalog Management comes with an intuitive, structured product browsing experience that helps key account managers find and add products to sales agreements by navigating through category hierarchies, performing keyword searches, sorting product lists, or filtering the list by qualified products.

See [Product Catalog Management](https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_discovery.htm&language=en_US).

## Set Up and Configure Product Configurator

To help key account managers customize the attributes of products in sales agreements, set up Product Configurator. A product configurator is a tool that helps users easily select attributes for products, validate product configurations, and get the latest, rules-driven prices for products based on their configurations. Key account managers can customize product configurations based on the structure and rules of the product portfolio that's set up with Product Catalog Management. They get the prices before, during, and after product configuration based on the pricing rules set up with Salesforce Pricing.

See [Product Configurator](https://help.salesforce.com/s/articleView?id=ind.product_configurator_introduction.htm&language=en_US) .

## Set Up Decimal Metrics for Sales Agreements

To help key account managers manage product quantities with greater precision, set up decimal metrics for sales agreements by specifying the default number of decimal places for quantity metrics across all sales agreements in your Salesforce org.

See [Set Up Decimal Metrics for Sales Agreements](https://help.salesforce.com/s/articleView?id=ind.sa_admin_define_decimal_scale.htm&release=264.0.0&type=5 "Specify the default number of decimal places for quantity metrics for all sales agreements in your Salesforce org. All quantity metric fields in the Sales Agreements table reflect the number of decimal places specified as the decimal scale. You can order the precise quantity of products you want using decimal values.")

## Configure Page Layouts for Revenue Management Features for Sales Agreements

To help key account managers use revenue management features in sales agreement record pages, customize the Sales Agreement and Sales Agreement Product page layout. Add, remove, and reposition the columns in the Edit Selected Sales Agreement Products window by editing the Sales Agreement Product multi-line layout.

See [Customize Page Layouts for Revenue Management Features for Sales Agreements](https://help.salesforce.com/s/articleView?id=ind.mfg_sa_revenue_page_layout.htm&type=5&language=en_US).