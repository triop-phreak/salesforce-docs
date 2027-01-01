---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d2165e2642f941767947a11a6422411fe84efed59d4c441037873f4a47836a9
title: Configure Products with Product Configurator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_configure_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_configure_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f316b72c205ddb2d305e2b112dc190b1ffab9d442995fd5315af3cafc035310a
description: Create complex product configurations with ease by using Product Configurator. Define attributes, variants, and metadata. Test and verify your product configurations with the built-in run-time experience. Your users can use the Product Configurator to easily configure the product options during the purchase process and view the relevant pricing.
products:
  - Revenue Cloud
release: "264"
---
# Configure Products with Product Configurator

Create complex product configurations with ease by using Product Configurator. Define attributes, variants, and metadata. Test and verify your product configurations with the built-in run-time experience. Your users can use the Product Configurator to easily configure the product options during the purchase process and view the relevant pricing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

Products are all the items and services that you sell to customers. There are two types of products: simple products and bundled products. Simple products don’t have an associated product hierarchy while bundled products generally have one.

Bundled products are a group of products that are sold together as one unit. A bundled product consists of a parent product and child products. The child products are listed as options in the Product Configurator. The product bundle definition determines the option group that is shown during product configuration.

![Static and configurable products](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_products.png)

Simple and bundled products are further classified into static or configurable products, depending on whether the products can be configured at run time.

The Type and Configure During Sale fields are available during the creation of product records.

- The Product Type field determines whether the product is a simple product or a bundled product.
- The Configure During Sale field determines whether the product is static or configurable.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

Static Simple Product: A 10 GBPS SFP+ transceiver is a single, standalone component with one specification. A customer buys it as-is to plug into a switch.

Simple Configurable Product: A fiber optic patch cable is a single product. However, customers must select a specific length and connector type before adding it to the cart.

Static Product Bundle: A quick-start rack mounting kit is a bundle that always contains the same fixed items: two steel rails, a bag of M6 screws, a cable management arm, and a physical installation guide. There are no choices for the buyer. It’s a pre-packaged set of items sold under one SKU.

Configurable Product Bundle: A next-gen rack server has a chassis comes with a pre-selected motherboard and a base cooling system. Customers must choose the CPU and RAM capacity. They can also add redundant power supplies, an enterprise RAID controller, or an extended 3-year Mission-Critical support tier.

- **[Configure Simple Products](https://help.salesforce.com/s/articleView?id=ind.product_configurator_configure_simple_products.htm&release=264.0.0&type=5)**  
    Configure a simple product to update its quantity and default attribute values.
- **[Configure Bundled Products](https://help.salesforce.com/s/articleView?id=ind.product_configurator_configure_bundled_products.htm&release=264.0.0&type=5)**  
    Configure a bundled product to update the quantity of products, and view the default options within option groups and the default values of attributes. You can select attributes for the parent bundle and child products.
- **[Get the Latest Pricing](https://help.salesforce.com/s/articleView?id=ind.product_configurator_get_latest_pricing.htm&release=264.0.0&type=5)**  
    Use Instant Pricing to control the pricing calls made for each configuration change. When you change product selections, the prices shown in the summary component change immediately.
- **[Validate Product Configuration](https://help.salesforce.com/s/articleView?id=ind.product_configurator_product_validation_enable.htm&release=264.0.0&type=5)**  
    Product validation rules enhance the performance and address potential errors before saving a configuration.
- **[Save and Reuse Configurations](https://help.salesforce.com/s/articleView?id=ind.product_configurator_considerations_to_save_and_reuse_configurations.htm&release=264.0.0&type=5)**  
    After you configure simple and bundled products, you can save the configurations and reuse them. You can also edit and delete saved configurations.