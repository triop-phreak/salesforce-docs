---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28d4d91d120910361ac85707e74078b04f762a6ca37dbff5e4111417e9a7c95e
title: Select and Configure Products in Enterprise Sales Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_product_selection_and_configuration_in_enterprise_salesmanagement_56470.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_product_selection_and_configuration_in_enterprise_salesmanagement_56470.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 138844fedd6d7a551ccbaf61d8ced6baf6e460411d3dc8305ddcdde0e7a80ed1
description: When you create an enterprise quote or enterprise order, add products to the quote or order and then configure, price, and validate the quote or order using Enterprise Sales Management capabilities.
products:
  - Communications
release: "264"
---
# Select and Configure Products in Enterprise Sales Management (Managed Package)

When you create an enterprise quote or enterprise order, add products to the quote or order and then configure, price, and validate the quote or order using Enterprise Sales Management capabilities.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

## Product Management Process Overview

Product management in Enterprise Sales Management begins with building your product model using Salesforce Industries Enterprise Product Catalog (EPC) features. EPC is a complex topic and is covered in the [CME Managed Package Administration Guide](https://help.salesforce.com/s/articleView?id=ind.comms_enterprise_product_catalog__epc_.htm&type=5&language=en_US).

Once you have created your product catalog using EPC, you're ready to assemble quotes, orders, and close sales deals in Enterprise Sales Management.

In addition, you can customize the offer selection and configuration user interface using [Lightning Web Components for Enterprise Sales Management](https://help.salesforce.com/s/articleView?id=ind.comms_t_lightning_web_components_for_enterprise_salesmanagement_65423.htm&release=264.0.0&type=5 "Enterprise Sales Management Lightning web components (LWCs) supplement Vlocity Lightning Web Components by incorporating calls to the Enterprise Sales Management SDK, which makes calls to Enterprise Sales Management APIs, Cart-Based APIs, Digital Commerce cacheable APIs, and Integration Procedures.") and the [SDK for Enterprise Sales Management](https://help.salesforce.com/s/articleView?id=ind.comms_t_sdk_for_enterprise_sales_management_65685.htm&release=264.0.0&type=5 "The Enterprise Sales Management Software Development Toolkit (SDK) is a JavaScript library that abstracts and simplifies the use of Enterprise Sales Management, Cart-Based, and Digital Commerce APIs.")

## Create Products and Offers

To get started creating product and offers in Enterprise Sales Management, follow these instructions:

- **[Offer Selection and Configuration in Enterprise Sales Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_offer_selection_56496.htm&release=264.0.0&type=5)**  
    Manage product catalog categories and offer details, which display inline pricing characteristics such as monthly recurring charges and one-time charges.
- **[Add Products in an Enterprise Quote or Enterprise Order (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_add_products_in_an_enterprise_quote_56613.htm&release=264.0.0&type=5)**  
    In an enterprise quote or enterprise order, you can add products and assign them to locations or subscribers. Using groups allows you to assign the same product to multiple group members and makes creating and managing the quote or order simpler. However, you can also assign products to individual locations or subscribers, which gives you the flexibility to customize the products for each individual location or subscriber.
- **[Modify Products in a Quote or Order in Enterprise Sales Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_modify_products_in_an_enterprise_quote_or_enterprise_order_in_enterprise_sales_management.htm&release=264.0.0&type=5)**  
    Sales resp can edit an enterprise quote or enterprise order to modify products. Modifying products includes adding or removing child products and changing attributes.
- **[Clone Products in a Working Cart in Enterprise Sales Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_clone_products_in_a_working_cart_in_enterprise_sales_management.htm&release=264.0.0&type=5)**  
    In the Enterprise Sales Management working cart, you can add a product multiple times by using the clone functionality. You can either Clone a product as configured in the cart or Clone with Defaults as configured in the product console. But the number of times you add a product matches the product's defined cardinality, and this count includes products added using both the clone options.
- **[Add and Assign Promotions in Enterprise Sales Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_add_and_assign_promotions_in_enterprise_salesmanagement_56816.htm&release=264.0.0&type=5)**  
    Add promotions to the promotions catalog and then assign promotions in your enterprise quote or enterprise order in the same way that you add other products. You can assign promotions to members or groups, or just add them to the quote or order without assigning them to members or groups.
- **[Set Up Contract-Based Pricing in Enterprise Sales Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_set_up_contract_based_pricing_in_enterprise_salesmanagement_56872.htm&release=264.0.0&type=5)**  
    In Enterprise Sales Management, contract-based pricing refers to using a frame agreement to determine the price applicable to a product.
- **[Pricing Controls in Enterprise Sales Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_pricing_controls_in_esm.htm&release=264.0.0&type=5)**  
    Enterprise Sales Management gives you several ways to adjust pricing on a quote: discounts, promotions, and price adjustments. Understand what each one does so that you pick the right tool and avoid pricing mistakes.
- **[Adjust Pricing in Enterprise Sales Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_adjust_pricing_in_enterprise_salesmanagement_56944.htm&release=264.0.0&type=5)**  
    Enterprise Sales Management product model offerings include detailed pricing adjustments and promotions built using Enterprise Product Catalog (EPC) and Industries CPQ pricing definitions.
- **[Make Bulk Pricing Adjustment (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_make_bulk_pricing_adjustments.htm&release=264.0.0&type=5)**  
    Adjust pricing for multiple products on the summary tab of your enterprise quote page or enterprise order page.