---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04d9a2e84b39d25931d80dd4d7b3ad73973e47d61e808db7f149dc3c6f161d71
title: Build Your Product Catalog in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_introduction.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_introduction.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57a5bb3560852b5606ff208b218ab0fd77b395bcc5ad65cdd251b909f8cac0c9
description: Product Catalog Management enables administrators and designers to create robust catalogs for any business. Accelerate your sales with personalized, browsable product offerings. Simplify complex catalog management, and ensure relevant products reach customers across all channels, from brick-and-mortar stores to ecommerce platforms and beyond.
products:
  - Revenue Cloud
release: "264"
---
# Build Your Product Catalog in Revenue Cloud

Product Catalog Management enables administrators and designers to create robust catalogs for any business. Accelerate your sales with personalized, browsable product offerings. Simplify complex catalog management, and ensure relevant products reach customers across all channels, from brick-and-mortar stores to ecommerce platforms and beyond.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

## Learn About Product Catalog Management

Listen to this podcast-style Audio Tour which introduces the key features of Product Catalog Management and how they work together. The audio features an AI-generated conversation between two database administrators.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note After you've had a chance to listen to the Audio Tour, head over to Trailhead and visit the [Product Catalog Management: Quick Look](https://trailhead.salesforce.com/content/learn/modules/product-catalog-management-quick-look).

## Product Catalog Management Architecture

For quick reference, here's a diagram showing how the key elements of Product Catalog Management fit together.

![A overview diagram of Product Catalog Management showing elements such as APIs, Catalog Management, Product Management, Attribute Management, and Rules.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_overview_diagram.png)

## Ready to Jump In?

To get started with Product Catalog Management, refer to these resources. In general, we recommend working through these sections in order.

- **[Begin Using Product Catalog Management](https://help.salesforce.com/s/articleView?id=ind.product_catalog_begin_using_product_catalog_management.htm&release=264.0.0&type=5)**  
    Review the supported products, editions, and permission sets for Product Catalog Management (PCM). Tailor the experience of using PCM for all users using permission sets to give them precise access to what they need.
- **[Product Catalog Management Set Up](https://help.salesforce.com/s/articleView?id=ind.product_catalog_set_up_product_catalog_management.htm&release=264.0.0&type=5)**  
    Product Catalog Management includes different permission sets for users. These users or personas perform various roles in implementing and managing your product portfolio. Configure your users to use Product Catalog Management and assign permission sets so that the users can access catalogs, products, attributes, rules, context definitions, product bundles, and more. To complete the setup of Product Catalog Management, adjust the page layout and field access on the product object.
- **[Plan Your Product Catalog](https://help.salesforce.com/s/articleView?id=ind.product_catalog_plan_catalog.htm&release=264.0.0&type=5)**  
    Learn how to plan your product catalog implementation and explore sample catalog configurations.
- **[Organize Your Products with Catalogs and Categories](https://help.salesforce.com/s/articleView?id=ind.product_catalog_catalogs.htm&release=264.0.0&type=5)**  
    A catalog is a collection of the products that you sell, organized into categories for easier browsing. You must create a catalog before you create catalog categories and assign products to the categories.
- **[Manage Dynamic Attributes in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.product_catalog_dynamic_attributes.htm&release=264.0.0&type=5)**  
    Attributes are the key characteristics or properties of products. Define your attributes, and then assign them to your products using product classifications.
- **[Create Product Templates Using Product Classifications](https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_classifications.htm&release=264.0.0&type=5)**  
    Product classifications are templates that organize your product catalog and streamline product creation. Define attributes once, and let subclassifications automatically inherit them, while still allowing you to manually override attributes as needed. Product classifications help you maintain data consistency and reduce repetitive manual tasks, allowing you to quickly define and launch products with shared characteristics.
- **[Create Products and Product Bundles in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.product_catalog_products.htm&release=264.0.0&type=5)**  
    Products are all the items and services that you sell to customers. There are two types of products: simple products and bundled products. Simple products are single-element products with no dependencies on any other products. Bundled products are a group of products that are sold together as one unit.
- **[Create Product Variants in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_product_variants_in_revenue_cloud.htm&release=264.0.0&type=5)**  
    Use product variants to group related products that share a common identity but differ by specific characteristics. Instead of creating separate, disconnected entries in your catalog for every minor difference, variants help you organize these options logically under a single umbrella record.
- **[Manage Qualification Rules for Products in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.product_catalog_qualification_rules.htm&release=264.0.0&type=5)**  
    Use qualification rules to define the customer eligibility and availability for products, or product categories. Configure qualification rules using criteria such as location, account attributes, purchase history, and more.
- **[Manage Product Selling Model in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_selling_model.htm&release=264.0.0&type=5)**  
    Product selling models define how you sell products. The models can be one time, term-defined, or evergreen.
- **[Product Discovery and Guided Product Selection](https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_discovery.htm&release=264.0.0&type=5)**  
    Use Product Discovery to provide a simple, structured product browsing experience for sales reps and customers to efficiently identify the most suitable products. Users can see product information such as images, description, pricing, product bundle details, and product attributes in a single comprehensive view.
- **[Product Catalog Management Limits](https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_limits.htm&release=264.0.0&type=5)**  
    Before you plan and create products, attributes, and a bundled product hierarchy in Product Catalog Management, make sure that you’re aware of the capabilities and limits.