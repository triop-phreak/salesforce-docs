---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5402158b8c261c29b23b30bc2cceaf4f83b2e4172f1bb5a4e8110be8b92d7e01
title: Add Products in an Enterprise Quote or Enterprise Order (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_add_products_in_an_enterprise_quote_56613.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_add_products_in_an_enterprise_quote_56613.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 083367f4b461fcb178ed1c19de58cc282f5ab0f9ae41dd3c282bacff4ae8eacd
description: In an enterprise quote or enterprise order, you can add products and assign them to locations or subscribers. Using groups allows you to assign the same product to multiple group members and makes creating and managing the quote or order simpler. However, you can also assign products to individual locations or subscribers, which gives you the flexibility to customize the products for each individual location or subscriber.
products:
  - Communications
release: "264"
---
# Add Products in an Enterprise Quote or Enterprise Order (Managed Package)

In an enterprise quote or enterprise order, you can add products and assign them to locations or subscribers. Using groups allows you to assign the same product to multiple group members and makes creating and managing the quote or order simpler. However, you can also assign products to individual locations or subscribers, which gives you the flexibility to customize the products for each individual location or subscriber.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

## Before You Begin

- Learn how to [Create an Enterprise Quote](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_an_enterprise_quote_55685.htm&release=264.0.0&type=5 "To create an enterprise quote for an account in Enterprise Sales Management, start by going to an account.").
- Learn how to [Manage Orders in Enterprise Sales Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_create_an_enterprise_order_from_a_quote.htm&release=264.0.0&type=5 "Create and modify orders from quotes, directly as orders, and submit final orders in Enterprise Sales Management.") and [Create an Enterprise Order Directly in Enterprise Sales Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_create_an_enterprise_order_directly.htm&release=264.0.0&type=5 "Skip creating a quote and create an enterprise order that has all the necessary technical information directly.").
- Prepare a list of subscribers to upload to your enterprise quote or order as described in [Create a File with Location or Subscriber Details](https://help.salesforce.com/s/articleView?id=ind.comms_t_bulk_upload_location_or_subscriber_details_55846.htm&release=264.0.0&type=5 "Adding location and subscriber details one at a time whenever you want to create a quote or enterprise order for an account can be tedious and time consuming. With Enterprise Sales Management, you can upload a file containing details of multiple locations or subscribers, which allows you to quickly use this information in your enterprise quote or enterprise order.").
- Upload a file with details of multiple subscribers as described in [Upload a File Containing Locations or Subscribers for an Account](https://help.salesforce.com/s/articleView?id=ind.comms_t_bulk_upload_location_or_subscriber_details_55846.htm&release=264.0.0&type=5 "Adding location and subscriber details one at a time whenever you want to create a quote or enterprise order for an account can be tedious and time consuming. With Enterprise Sales Management, you can upload a file containing details of multiple locations or subscribers, which allows you to quickly use this information in your enterprise quote or enterprise order.").
- Create the subscriber group to which you want to add products as described in [Create Groups in Enterprise Sales Management](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_groups_in_enterprise_salesmanagement_56170.htm&release=264.0.0&type=5 "After you add a list of locations or subscribers to an enterprise quote or enterprise order, you can organize locations and subscribers into groups.").

Once you're ready to add products to quotes or orders, follow these instructions:

- **[Add Products For Subscribers in Enterprise Sales Management](https://help.salesforce.com/s/articleView?id=ind.comms_t_add_products_in_an_enterprise_quote_56613.htm&release=264.0.0&type=5)**  
    Add, assign, and configure products for subscribers.
- **[Add Products For Locations in Enterprise Sales Management](https://help.salesforce.com/s/articleView?id=ind.comms_t_add_products_in_an_enterprise_quote_56613.htm&release=264.0.0&type=5)**  
    Before you add products for selected locations, you can check if the products you're interested in are available at all the selected locations. You might find that not all product families are supported at all the selected locations. You can choose to create the enterprise quote or enterprise order anyway, or you can select the option to remove locations where selected products aren't available.

## Add Products For Subscribers in Enterprise Sales Management

Add, assign, and configure products for subscribers.

1. On the enterprise quote page or enterprise order page, go to the Subscriber tab.
2. To view the subscribers grouped according to your requirement, select the required group from the **Group by** menu.
    
    ![Group By setting with Executives selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/resources-product/images/b2b_group_subscribers_by_executives.png)
3. Select the required groups or members. If an offer is assigned to a group, it is displayed in aggregate for the group, not for each member. If an offer is assigned to multiple members, quote items or order items are created for each member.
4. When you're done selecting subscribers, click **Add Products**.
    
    ![Subscriber Quote page with Add Products highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/resources-product/images/b2b_select_group_members_add_products.png)
5. Select a catalog and a product.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_tip.png)
    
    Tip
    
    If no products are displayed, it indicates that the account you're using isn't active. For products to be displayed, the account must have the status **Active** and the **Active** flag must be set to **Yes**.
6. Configure any of the product's options, as required.
    
    The configured product line items are displayed for the group.
7. You can click **Assign Services** to assign the selected services to subscribers and to add or remove subscribers.
8. When you are done configuring the products and assigning them to subscribers, click **Add to Subscribers**.
9. To view the quote or order, go to the Summary page. The configured product line items are displayed for the group.

## Add Products For Locations in Enterprise Sales Management

Before you add products for selected locations, you can check if the products you're interested in are available at all the selected locations. You might find that not all product families are supported at all the selected locations. You can choose to create the enterprise quote or enterprise order anyway, or you can select the option to remove locations where selected products aren't available.

1. On the enterprise quote page or enterprise order page, go to the Location tab.
2. To view the locations grouped according to your requirement, select the required group from the **Group by** menu.
3. Select the required groups or members. If an offer is assigned to a group, it is displayed in aggregate for the group, not for each member. If an offer is assigned to multiple members, quote items or order items are created for each member.
4. When you're done selecting locations, go to the overflow menu at the top of the page and select **Check Serviceability**.
5. Select the product families for which you want to check serviceability and then click **Proceed**.
6. To view the serviceability result, in **Displaying**, click **Serviceability**.
    
    The columns displayed vary depending on the product family selected from the serviceability check. For example, if you selected Internet, the serviceability check shows columns for broadband connection type, the maximum download speed, and the maximum upload speed.
7. When you're done viewing the serviceability results, click **Add Products**.
8. Select a catalog and a product.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_tip.png)
    
    Tip
    
    If no products are displayed, it indicates that the account you're using isn't active. For products to be displayed, the account must have the status **Active** and the **Active** flag must be set to **Yes**.
9. Configure any of the product's options, as required.
    
    The configured product line items are displayed for the group.
10. If the selected product isn't available at any of the selected locations, a banner displays a message and provides an option to fix the serviceability issue. If you click Fix Now, locations where the selected products aren't available are removed and the product is added only for locations where it is available.
11. You can click **Assign Services** to view the selected locations. You'll notice that locations that you had selected earlier, where the selected product isn't available, have been removed. You can continue to to add or remove locations.
12. When you are done configuring the products and assigning them to locations, click **Add to Location**.
13. To view the quote or order, go to the Summary page. The configured product line items are displayed for the group.