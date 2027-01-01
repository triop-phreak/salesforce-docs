---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97c7f9c724ac54f5ec97679c6c7ef1730eba781ab35f7645e4d38e433dcc9932
title: Commerce Cart, Checkout, and Shipping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_comm_cart_checkout_shipping.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_cart_checkout_shipping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d78f30132789f76f06b1ac4b15a245d7e91a13188e18821575e4a90887a5bee
description: Give B2B buyers more flexibility to organize, share, and check out their carts. Buyers can maintain multiple saved carts, share carts with team members, import and export cart contents with CSV files, and request quotes or check out from any saved cart. After checkout, buyers can see pending and failed orders and track order status in localized stores, while you can automate resource cleanup and email notifications for failed orders.
products:
  - Cross Cloud
release: "264"
---
# Commerce Cart, Checkout, and Shipping

Give B2B buyers more flexibility to organize, share, and check out their carts. Buyers can maintain multiple saved carts, share carts with team members, import and export cart contents with CSV files, and request quotes or check out from any saved cart. After checkout, buyers can see pending and failed orders and track order status in localized stores, while you can automate resource cleanup and email notifications for failed orders.

- **[Maintain Multiple Carts Simultaneously (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_advcart.htm&release=264.0.0&type=5)**  
    With advanced cart management for B2B Commerce, now generally available, buyers can have multiple independent carts, each organized for a different project. Buyers can name, rename, or delete a saved cart to keep their procurement organized.
- **[Request Quotes and Checkout from Saved Carts](https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_quotes_checkout.htm&release=264.0.0&type=5)**  
    Let B2B buyers request quotes and complete checkout from any saved cart. Buyers can manage multiple purchasing scenarios simultaneously without switching between carts or losing progress. Previously, you needed to switch to the default cart.
- **[Split Shipment, Apply Coupons, and Add Gifts to a Saved Cart](https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_savedcarts_couponsgifts.htm&release=264.0.0&type=5)**  
    Let your B2B buyers configure multi-address shipping, add gift wrapping and messages, and apply coupon codes in their cart by adding new components to your pages. Buyers can also apply different coupons to different carts without the need to switch to the default cart.
- **[Organize Your Carts by Date](https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_savedcarts_sortpage.htm&release=264.0.0&type=5)**  
    B2B buyers can now sort their cart list by created or modified date. The cart list shows the default cart at the top along with the four most recently modified carts.
- **[Speed Up Bulk Ordering by Using a CSV File](https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_savedcart_importexport.htm&release=264.0.0&type=5)**  
    Populate a cart with multiple line items in a single action by importing a CSV file. If a buyer has a large or complex order, they no longer need to add products one at a time. Before checkout, you can export to a CSV file to review, edit, or share order details outside the storefront. Prepare or update cart contents in spreadsheet workflows and then move data into B2B Commerce.
- **[Let Buyers Save Orders to a Template for Reuse](https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_b2b_ordertemplates.htm&release=264.0.0&type=5)**  
    Buyers can save individual products or an entire cart to an order template and use the template to repopulate a cart to repeat an order. The template maintains the details of the order, including bundle options, quantities, and subscription selections. A buyer can add individual products from the product details page to a template or save an entire cart. When placing an order, buyers can add multiple order templates to a cart. This feature is automatically enabled in new B2B Commerce stores. You must add the component for an existing store.
- **[Collaborate on B2B Orders with Shared Cart Permissions](https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_sharecart.htm&release=264.0.0&type=5)**  
    Simplify complex purchasing workflows as B2B Commerce buyers can now share carts with team members on their account. Buyers can grant view, edit, or check out access to facilitate internal approvals without sharing login credentials. Team members can easily track active collaborators and manage shared carts.
- **[View When Orders Are in Pending or Failed State](https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_postorder264.htm&release=264.0.0&type=5)**  
    Buyers in your B2B store can now see if their order is pending or failed immediately after placing the order. Previously, the confirmation page showed no record of the order if it was pending or failed. Pending orders prior to this release don't appear in Order History.
- **[Automatically Release Reserved Resources for Failed Orders](https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_releaseresources.htm&release=264.0.0&type=5)**  
    When an order fails, you can now release the items that have been reserved to prevent inventory mismatch. Separately configure payment reversal in your B2B store for failed orders. Alternatively, you can configure your own post-order cleanup mechanism for failed orders.
- **[Show Order Status in Order Details for Localized Stores](https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_shipment_tracker_translation.htm&release=264.0.0&type=5)**  
    Buyers who view your store in languages other than English can now track the current status of their order in the Shipment Tracker on the Order Details page. Previously, when data translation was enabled and Order Summary Status picklist values were translated, the Shipment Tracker didn't display the order status.
- **[Automate Email Notifications for Failed Orders](https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_automatefailedorderemails.htm&release=264.0.0&type=5)**  
    Notify buyers when a cart wasn't converted to an order. If a cart has a Failed status, an Order Creation Failure email is sent to the buyer. The email isn't sent for carts that are pending.
- **[Update Stores Prior to Summer '25 That Use Place Order Orchestration](https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_placeorderintegration264.htm&release=264.0.0&type=5)**  
    If you have a B2B store that was created before Summer '25 that uses Place Order orchestration, it's excluded from the Order Ingestion job—a background process in which Checkouts and carts become orders. The Order Ingestion job now skips carts and checkout sessions from B2B stores that still use Place Order orchestration from before Summer '25.