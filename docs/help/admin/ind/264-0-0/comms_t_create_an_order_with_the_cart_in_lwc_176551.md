---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6c4538a66cde9b3147cb4790efaea68ce425ec406e880f23a2c5492f959d9f2
title: Create an Order with the Cart in LWC
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_create_an_order_with_the_cart_in_lwc_176551.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_create_an_order_with_the_cart_in_lwc_176551.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc3624c5c3c5ea1458a51607fbdfaae5047db8ebb3dc46bd8980c51a89b27e27
description: You can create an order from the Industries CPQ Cart in LWC from the Orders tab, as well as from an account page or from a quote. From the Cart, you can search, configure, and add products and promotions from the product catalog. You can also add predefined or custom discounts, manually adjust prices, and set the number of each product to order.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create an Order with the Cart in LWC

You can create an order from the Industries CPQ Cart in LWC from the Orders tab, as well as from an account page or from a quote. From the Cart, you can search, configure, and add products and promotions from the product catalog. You can also add predefined or custom discounts, manually adjust prices, and set the number of each product to order.

You can add products and promotions in two places in the Cart:

- From the Catalog tab — Search and configure products and search for promotions before you add them to the Cart. You can also select and configure multiple products. The Catalog tab doesn't show the Cart and its items by default. This tab provides more area to display available catalog items. This layout helps when reviewing several possible products or discounts. To see the Cart from the Catalog tab, click **Preview Cart** to show a smaller view of the Cart on the right.
    
    ![Preview Cart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_cart_catalog_tab.png)
- From the Cart tab — The Cart tab shows the Cart items and all applied promotions and discounts, but you can search for products and promotions here, too. Click **Add Products** to show a smaller Catalog Preview on the left. This Catalog view is useful when adding specific items. Add defined or custom discounts from the Cart tab.
    
    ![Add products to the cart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_cart_cart_tab.png)

If you have products with different versions, the product list shows only one active version of a product (standalone or root product of a bundle). This listing is based on the versioning start and end dates for each version. It then compares the versioning dates to the creation date for quotes and opportunities and the order requested date (if available) or start date. If no product version has a versioning end date after these order, quote, or opportunity dates, no product version is listed. Check the version of products in the Catalog, Cart, or the configuration dialog.

![Examples of products with version information shown in the Cart, the Catalog, and the configuration dialog.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq__lwc_version_cart_catalog_config.png)

1. From the App Launcher, search for and open Industries CPQ.
2. On the Orders tab, click **New**.
    
    The New Order dialog box is displayed.
    
    ![The New Order dialog box.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/neworderfall18.png)
    
    ![The New Order dialog box.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/neworderenergy.png)
3. Enter the following information:
    
    - **Account Name** is a lookup to the account associated with the order.
    - **Order Start Date** is the date on which the order becomes effective.
    - **Status** is the stage the order has reached.
    - **Price List** shows the available products and promotions.
    
    For more information about other fields, see [Order Fields](https://help.salesforce.com/s/articleView?id=sf.order_fields.htm&type=0&language=en_US&release=206.15) in Salesforce Help.
4. Click **Save**.
    
    The Cart in LWC opens with the Cart tab open by default. To modify the order, such as the price list, order name, billing address, or other fields, click the Details tab. Then, click the edit icon ![The pencil icon to edit or configure](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/productconsole_editbutton.jpg) for a field to modify. In Winter '22 and later, change the price list used for the Cart in the Details tab. In Spring '22 and later, you can also change the price list in the Cart.
5. To list items that the account or order isn't qualified for, click **Disqualified**.
    
    By default, **Qualified** is selected.
    
    ![The Qualified and Disqualified buttons in the Catalag and Cart tabs.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_cart_qualified_buttons.png)
6. To change the price list, click the name of the price list and select a price list.
    
    ![Selecta pricelist](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/select_pl.png)
7. To browse for items, select an item category.
    
    Only the items in that category are shown.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_tip.png)
    
    Tip
    
    In the Catalog tab, you can change the layout between list and tile views. The list view shows fewer details about each item and shows more items. The tile view shows more item details in a larger tile.
    
    ![The buttons for showing the catalog in a list or panel view](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_cart_catalog_layout_buttons.png)
    
    ![Example of the catalog categories in the Cart: Plan with Device, VPN Offers, and Mobile Offers are categories](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_cart_catalog_hierarchy.png)
8. To search for products or promotions, enter the search phrase.
    
    For details, see [Search for Products and Promotions from the Cart in LWC](https://help.salesforce.com/s/articleView?id=ind.comms_t_search_for_products_and_promotions_from_the_cart_in_lwc_176979.htm&release=264.0.0&type=5 "From the Industries CPQ Cart, you can search for promotions and products that are in the selected price list.").
9. Click the checkbox for one or more items to add to the Cart.
    
    If you change catalog categories, selections are removed.
10. To configure the selected items before adding to the Cart, click the Configure button that shows the number of selected items.
11. Configure or add the items to the Cart.
    
    - To configure the selected items before adding to the Cart, click the **Configure** button that shows the number of selected items. A configuration dialog shows all the selected items. You can also click **Configure** for an individual item. After you finish configuring items, they're added to the Cart.
        
        Starting in Winter '23, for products with collapsible hierarchy set to true, you can browse and search for child bundles and add-ons for the product when configuring it.
        
        Starting Spring '23, you can quickly assign multiple attributes to products in the cart without repricing the cart with each change. Now, update multiple attributes and when you're done, click **Update Cart**. To enable this feature and see the **Update Cart** button, see [Enable Rapid Attribute Configuration](https://help.salesforce.com/s/articleView?id=ind.comms_enable_rapid_attribute_attribute_configuration_.htm&language=en_US)
    - To add the selected items to the Cart without configuring them first, click the **Add to Cart** button that shows the number of selected items. You can also click **Add to Cart** for an individual item.
    
    The total bar displays the price totals of the items in the cart. By default, the total bar includes the recurring total, one-time total, and order total.
    
    For the Unit Rate in the Fixed Energy product, the Usage Price Total is a forecasted price based on an estimate of energy consumption.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    If a required attribute is missing, an error message appears at the top of the cart. To see a list of all errors, click **Click here to review** .
12. Click the Cart or Solution Details tab to review and modify the items.
    
    The Solution Details tab has the View By feature. Use this feature to group the items in the Cart by specific attributes.
    
    ![The menu list of View By options in the Solution Details tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_cart_solution_details_viewby.png)
    
    - To add discounts, click the Cart tab, and click **Add Discount**. See [Define Custom Discounts from the Cart in LWC](https://help.salesforce.com/s/articleView?id=ind.comms_t_define_custom_discounts_from_the_cart_in_lwc_203793.htm&release=264.0.0&type=5 "You can view discounts that are eligible for your order, account, or contract in the selectable list of the Industries CPQ Cart. You can create custom discounts in the Cart if none of the available discounts match your criteria. In this scenario, you can create a custom discount for a set of products or catalog and assign a custom discount amount with a custom time frame (if required).").
    - To change the one-time or recurring charges for an item, click the ![Vertical ellipsis icon for actions menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_action_ellipsis_icon.png) action menu, and select **Adjust Price**. See [Manual Price Changes in the Cart](https://help.salesforce.com/s/articleView?id=ind.comms_manual_price_changes_in_the_cart.htm&release=264.0.0&type=5 "Sometimes your account managers need to adjust a price to resolve a customer complaint, match prices with a competitor, or ensure that a customer renews their service contract.").
    - To remove a line item from the cart, click the ![Vertical ellipsis icon for actions menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_action_ellipsis_icon.png) action menu, and select **Delete**. See [Delete a Line Item From the Cart in LWC](https://help.salesforce.com/s/articleView?id=ind.comms_t_delete_a_line_item_from_the_cart_in_lwc_177126.htm&release=264.0.0&type=5 "Delete line items from the Cart in LWC. You can remove products from the Cart without having to detach the promotions applied to these products first in Spring '22 and later. Promotions’ eligibility is evaluated after the product is removed. The promotion is removed or kept based on the evaluation results.").
    - To configure an item in the Cart, click the ![Vertical ellipsis icon for actions menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_action_ellipsis_icon.png) action menu, and select **Configure**. See [Configure a Product from the Cart in LWC](https://help.salesforce.com/s/articleView?id=ind.comms_t_configure_a_product_from_the_cart_in_lwc_177037.htm&release=264.0.0&type=5 "You can configure a product in the Industries CPQ Cart. Though you can configure products before adding them to the Cart, you can configure them in the Cart. For example, you added a promotion before adding the products, or the product's original configuration requires an update.").
13. If a product bundle has child items or options, click the ![Vertical ellipsis icon for actions menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_action_ellipsis_icon.png) action menu, and select **Configure**.
    
    You can also manage these child line items. See [Child Line Items in the Cart in LWC](https://help.salesforce.com/s/articleView?id=ind.comms_t_child_line_items_in_the_cart_in_lwc_177085.htm&release=264.0.0&type=5 "In Industries CPQ in LWC, you can expand the Cart's items to see their child items. You can remove, configure, and price adjust line items.").
    
    If products have different versions, the configuration dialog shows the correct version of the child products based on the opportunity, quote, or order's reference date. See [Versioning Reference Dates](https://help.salesforce.com/s/articleView?id=ind.comms_versioning_reference_dates.htm&release=264.0.0&type=5 "For versioned products, reference dates determine which product version to use and affect the product structures. The reference dates and their use vary by object and business process. The availability of products is not based solely on the Versioning Start and End dates.").
14. When you complete configuring line items, click **Submit Order**.

See Also:

- [Cancel an In-Flight Order](https://help.salesforce.com/s/articleView?id=ind.comms_cancel_an_in_flight_order.htm&language=en_US)
- [Amend In -Flight Orders](https://help.salesforce.com/s/articleView?id=ind.comms_amend_in_flight_orders.htm&language=en_US)