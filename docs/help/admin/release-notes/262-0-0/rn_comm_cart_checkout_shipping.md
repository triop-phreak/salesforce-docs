---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c202bc91640b034eec8973b28eb636d5e483ceed28f66768f2b3d93b3d53d259
title: Commerce Cart, Checkout, and Shipping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_comm_cart_checkout_shipping.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_cart_checkout_shipping.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fee2f7e979be167bdd6c00da19d781cd0b4ee55d0cfd0200480a7ddecfa5c9cd
description: Buyers can reorder configurable products with their original selections in one click, move approved quotes to the cart to complete a purchase, and request new quotes from the Product page. Contact your account executive to turn on multiple carts and help buyers create and manage multiple independent shopping carts.
products:
  - Cross Cloud
release: "262"
---
# Commerce Cart, Checkout, and Shipping

Buyers can reorder configurable products with their original selections in one click, move approved quotes to the cart to complete a purchase, and request new quotes from the Product page. Contact your account executive to turn on multiple carts and help buyers create and manage multiple independent shopping carts.

- **[Improve Buyer Efficiency by Using Advanced Carts](https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_multicart.htm&release=262.0.0&type=5)**  
    Your B2B store buyers can now simplify complex procurement by staging products across multiple independent carts. While the checkout is streamlined through the default cart for now, buyers can seamlessly categorize upcoming projects or save curated lists for future reference without losing track of items.
- **[Speed Up Bulk Ordering by Using a CSV File](https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_cartimportexport.htm&release=262.0.0&type=5)**  
    Buyers with large or complex orders no longer need to add products to their cart one at a time. You can now populate a cart with many line items in a single action by importing a CSV file. Export to a CSV file to review, edit, or share order details outside the storefront before checkout. Prepare or update cart contents in spreadsheet workflows and then move data into B2B Commerce.
- **[Reorder Configurable Products in One Click](https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_reorder_configurable_products.htm&release=262.0.0&type=5)**  
    Reorder previously purchased configurable products and bundles without manual reconfiguration. When buyers reorder, their original selections flow directly into the cart. This one-click process saves time for repeat-orders and reduces the risk of configuration errors.
- **[Turn Quotes into Orders with Self-Service Checkout](https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_rfq_enhancements.htm&release=262.0.0&type=5)**  
    Speed up the purchasing process by letting B2B buyers transition a quote into the cart for checkout. A buyer can move approved quotes to purchase items at negotiated prices without the assistance of a sales rep or copy items from unapproved quotes to purchase them at list price. Get buyer attention sooner by providing authenticated users and unauthenticated guest users an option to request quotes directly from the Product page.
- **[Validate Orders with External Service Callouts During Checkout](https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_checkout_place_order_validation_extensibility.htm&release=262.0.0&type=5)**  
    Use the Place Order Validation extension to connect your checkout flow to external systems by making synchronous Apex callouts during streamlined checkout. Validate order details, such as inventory availability or customer credit status, against an ERP or other external system before completing a transaction.