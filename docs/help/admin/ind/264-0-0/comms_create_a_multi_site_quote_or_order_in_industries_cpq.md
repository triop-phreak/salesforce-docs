---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f2af457361ede04043d6a01636fc1ff23ec456fc19c7c8f34b0fcf336ad95cd
title: Create a Multi-Site Quote or Order in Industries CPQ
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_a_multi_site_quote_or_order_in_industries_cpq.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_a_multi_site_quote_or_order_in_industries_cpq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d685fb29701b0ed28257b8256fac8dc8a5ad3f2373bbcd5ed636b4b4afe80700
description: When you create a master quote or order from an opportunity, it’s linked to the account with which the opportunity is associated. You can create multi-site groups based on the service points, premises, service accounts, subscribers, and other objects associated with the account. After you add and configure products, promotions, and discounts to a group, you can then apply them to all the individual members of the group. At that point, a child quote or order is created for each group member.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create a Multi-Site Quote or Order in Industries CPQ

When you create a master quote or order from an opportunity, it’s linked to the account with which the opportunity is associated. You can create multi-site groups based on the service points, premises, service accounts, subscribers, and other objects associated with the account. After you add and configure products, promotions, and discounts to a group, you can then apply them to all the individual members of the group. At that point, a child quote or order is created for each group member.

This procedure is for the Lightning Web Components (LWC) version of Industries CPQ available in Spring '22 and later. See [Industries CPQ in LWC](https://help.salesforce.com/s/articleView?id=ind.comms_t_industries_cpq_in_lwc_176340.htm&release=264.0.0&type=5 "For Winter '22 and later, Industries CPQ is available in a Lightning Web Components (LWC) interface. Open the Industries CPQ app from the Salesforce app launcher. The Cart for Industries CPQ has a new LWC layout. You can select Add Products to open the Cart in LWC from an order or quote from the Industries CPQ app or from another app, such as Sales. You can also open the Cart from the Assets tab for an account.").

1. From an opportunity, click **New Multi-Site Order**, or select **New Multi-Site Quote** from the opportunity menu.
    
    You can only create a multi-site quote or order from an opportunity. You can't start one from the Quotes or Orders tab.
    
    The **Multi-Site Quote** and **Multi-Site Order** menu items open the Angular JS version.
    
    ![The New Multi-Site Order button and the New Multi-Site Quote menu item are highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_multisite_create.png)
2. In the dialog, provide the quote or order information, and click **Next**.
3. In the group tab, select items to add to groups.
    
    1. To view specific attributes for each item, click ![A gear icon for configuration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/icon___config.png)and select the columns to display.
    2. After selecting items, select **Add New Group** or an existing group.
    3. For a new group, enter the group's name and description, and click **Save**.
    4. To remove a member from a group, click ![The down arrow for the menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/menu_down_arrow.png) and select **Remove from Group**.
    5. After creating groups, click **Next** to group the next type of items to group or to open the cart.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note The items shown are based on your selection in the new quote or order dialog. If you selected more than one type of items, you can select and group items of each type. For example, if you selected premises, service points, and service accounts, the group tab guides you through creating groups for each type.
4. From the cart, you can create groups or modify groups that you created in step 3. If you skipped creating groups earlier, create them here so that you can add products to the cart.
5. In the Group Carts tab, select an item type (A) and then a group (B).
    
    Only one group is shown in the cart at a time.
    
    For example, if you select service points as the item type, all the groups for service points are available. If you select the Smart Meter Service Points, that group then appears in the cart.
    
    ![An example of the Group Carts tab with service point as the item type and the Smart Meter Service Points as the group.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_multisite_cart_select_group.png)
6. In the Group Carts tab, add products, promotions, and discounts to the selected group.
    1. Click **Add Products** to products and promotions. For details, see [Search for Products and Promotions from the Cart in LWC](https://help.salesforce.com/s/articleView?id=ind.comms_t_search_for_products_and_promotions_from_the_cart_in_lwc_176979.htm&release=264.0.0&type=5 "From the Industries CPQ Cart, you can search for promotions and products that are in the selected price list.").
    2. Configure products before or after you add them to the cart. See [Configure a Product from the Cart in LWC](https://help.salesforce.com/s/articleView?id=ind.comms_t_configure_a_product_from_the_cart_in_lwc_177037.htm&release=264.0.0&type=5 "You can configure a product in the Industries CPQ Cart. Though you can configure products before adding them to the Cart, you can configure them in the Cart. For example, you added a promotion before adding the products, or the product's original configuration requires an update.").
    3. Click **Add Discounts** to select an existing discount or to create a custom discount. See [Define Custom Discounts from the Cart in LWC](https://help.salesforce.com/s/articleView?id=ind.comms_t_define_custom_discounts_from_the_cart_in_lwc_203793.htm&release=264.0.0&type=5 "You can view discounts that are eligible for your order, account, or contract in the selectable list of the Industries CPQ Cart. You can create custom discounts in the Cart if none of the available discounts match your criteria. In this scenario, you can create a custom discount for a set of products or catalog and assign a custom discount amount with a custom time frame (if required).").
    4. If needed, adjust the price of products in the cart. See [Manually Adjust a Price in the Cart in LWC](https://help.salesforce.com/s/articleView?id=ind.comms_manually_adjust_a_price_in_the_cart_in_lwc.htm&release=264.0.0&type=5 "You can apply adjustments to both one-time and recurring pricing. Salesforce calculates an adjustment you want to make against a base price to determine the final price.").
7. After adding products, promotions, and discounts to a group, click **Apply to Members**.
    
    ![An example of the bell icon selected with a sample notification.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_multisite_cart_apply_notification.png)
    
    - Child quotes or orders are created for all the group members. If you add members to the group or change the products, promotions, or discounts, click **Apply to Members** again to recreate the child quotes or orders.
    - The group in the cart has a gray check before the group name. The **Validate and Price** button is available.
        
        ![An example order shows the results of Apply to Members. The group in the cart has a grey checkmark. The Validate and Price button is also available.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_multisite_cart_apply_members.png)
    - You can also verify the status for the group and its members by clicking the group menu. The group has a gray check, and each member has a status of Applied.
        
        ![An example of an order where the group menu shows the group's status and its members.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_multisite_cart_apply_group_status.png)
8. For each group in each item type, repeat steps 5–7.
9. To address the null pointer exception when using MultiService ApplyToGroup, please follow these steps:
    1. Ensure all service points are linked to the same premise: This premise should be specified in the vlocity\_cmt\_\_PremisesId\_\_c field on the account.
    2. Review the configuration of the quote group: Verify that the member type is set correctly to service point.

[Validate, Price, and Submit a Multi-Site Quote or Order in Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_validate__price__and_submit_a_multi_site_quote_or_order_in_industries_cpq.htm&release=264.0.0&type=5 "After you add products to a group and create the child quotes and orders, you can validate and price the quote or order for multiple locations. You can then submit the final orders in the Group Cart. You can only validate, price, and submit multi-site quotes and orders in the Industries CPQ Cart.")

[Multi-Site Quote and Order Capture for Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_multi_site_quote_and_order_capture.htm&language=en_US)