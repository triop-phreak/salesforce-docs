---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7abb89b809578a736bb3638ef9fd1530e4b9d0d2c6c9baf3843cb8424b08fc9
title: Clone Products in a Working Cart in Enterprise Sales Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_clone_products_in_a_working_cart_in_enterprise_sales_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_clone_products_in_a_working_cart_in_enterprise_sales_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0fcdf43e410493d87d4b2a9cf6a0e73c1c3174c532207f53c1fa8b979efd6028
description: In the Enterprise Sales Management working cart, you can add a product multiple times by using the clone functionality. You can either Clone a product as configured in the cart or Clone with Defaults as configured in the product console. But the number of times you add a product matches the product's defined cardinality, and this count includes products added using both the clone options.
products:
  - Communications
release: "264"
---
# Clone Products in a Working Cart in Enterprise Sales Management (Managed Package)

In the Enterprise Sales Management working cart, you can add a product multiple times by using the clone functionality. You can either Clone a product as configured in the cart or Clone with Defaults as configured in the product console. But the number of times you add a product matches the product's defined cardinality, and this count includes products added using both the clone options.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- **[Clone a Product as Configured (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_clone_products_in_a_working_cart_in_enterprise_sales_management.htm&release=264.0.0&type=5)**  
    The standard Clone action creates an exact duplicate of a product in the working cart. The new product preserves all configurations and attribute modifications made after the original product was added.
- **[Clone a Product with Defaults (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_clone_products_in_a_working_cart_in_enterprise_sales_management.htm&release=264.0.0&type=5)**  
    When you duplicate a product in the working cart using the Clone with Defaults action, it creates a new copy of the product without any of your earlier configurations. Instead, it uses the default settings and data from the Product Console and the Pricebook. This is limited by the product's defined cardinality.

## Clone a Product as Configured (Managed Package)

The standard Clone action creates an exact duplicate of a product in the working cart. The new product preserves all configurations and attribute modifications made after the original product was added.

1. Identify the product you want to add to your working cart.
2. To add a product to your cart, select the product and click **Add to Cart**.
3. Click **Add to Configuration Cart**.
4. Configure the newly added product by modifying its attributes as needed.
5. To add the same product to the cart with your configurations, click **Clone**.
    
    The cloned product retains all the earlier configurations you’ve made.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note The Clone option isn’t available when you reach the maximum quantity allowed for the product in the cart.

## Clone a Product with Defaults (Managed Package)

When you duplicate a product in the working cart using the Clone with Defaults action, it creates a new copy of the product without any of your earlier configurations. Instead, it uses the default settings and data from the Product Console and the Pricebook. This is limited by the product's defined cardinality.

1. Identify the product you want to add to your working cart.
2. To add a product to your cart, select the product and click **Add to Cart**.
3. Click **Add to Configuration Cart**.
4. Configure the newly added product by modifying its attributes as needed.
5. To add the same product to the cart again with no configurations, click **Clone with Defaults**.
    
    This action creates a new copy of the product, but it resets all configurations to the default settings and data from the Product Console and the Pricebook.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note The Clone with Defaults option isn’t available when you reach the maximum quantity allowed for the product in the cart.
6. Configure the cloned product if required.