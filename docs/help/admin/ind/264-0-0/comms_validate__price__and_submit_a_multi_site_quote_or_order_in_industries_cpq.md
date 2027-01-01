---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 290a037c7db8b4661c377d774956c7248a2b1ab302e3c3fe90cec6d447bc48b0
title: Validate, Price, and Submit a Multi-Site Quote or Order in Industries CPQ
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_validate__price__and_submit_a_multi_site_quote_or_order_in_industries_cpq.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_validate__price__and_submit_a_multi_site_quote_or_order_in_industries_cpq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 65934749ccc4b49320fe103d0df0b18419793b777dfc56153db178417c32df61
description: After you add products to a group and create the child quotes and orders, you can validate and price the quote or order for multiple locations. You can then submit the final orders in the Group Cart. You can only validate, price, and submit multi-site quotes and orders in the Industries CPQ Cart.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Validate, Price, and Submit a Multi-Site Quote or Order in Industries CPQ

After you add products to a group and create the child quotes and orders, you can validate and price the quote or order for multiple locations. You can then submit the final orders in the Group Cart. You can only validate, price, and submit multi-site quotes and orders in the Industries CPQ Cart.

Before You Begin:

- Create a multi-site quote or order.
- Add products, promotions, and discounts to the cart for each group.
- Apply the cart to all members of the group to create child quotes and orders.

1. Open a parent quote or order.
2. In the Group Carts tab, select an item type (such as Service Points) and then a group (such as Smart Meter Service Points) with a gray check.
3. Click **Validate and Price**.
    
    When each group is validated and priced, a notification is available and gives the status.
    
    ![Notifications](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_multisite_cart_validate_notification.png)
    
    - The group in the cart has a green check before the group name. The **Submit Orders** button is available.
        
        ![An example order shows the results of Validate and Price. The group in the cart has a green checkmark. The Submit Orders button is also available.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_multisite_cart_validate_result.png)
    - You can also verify the status for the group and its members by clicking the group menu. The group has a green check, and each member has a status of Applied.
        
        ![An example of an order where the group menu shows the group's status and its members.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_multisite_cart_validate_group_status.png)
4. After validation and pricing complete for each group, click **Submit Orders**.
    
    Only the orders for the selected group and its members are submitted. When each order is submitted, a notification is available and gives the status.
    
    - The group in the cart has a lock before the group name. The **Submit Orders** button is unavailable.
        
        ![An example order shows the results of Submit Orders. The group in the cart has a lock symbol. The Submit Orders button is also unavailable.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_multisite_cart_submit_result.png)
    - You can also verify the status of the group and its members by clicking the group menu. The group has a lock icon.
        
        ![An example of an order where the group menu shows the group's status and its members.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_multisite_cart_submit_group_status.png)
5. Repeat steps 2–4 for each group of each item type.
    
    For example, if you have another premise group, select and configure it. Select **Service Points** as an item type and then a group.

Submitting a parent quote creates orders and the corresponding assets. Submitting a parent order creates the corresponding assets.

See [View Multi-Site Orders on the Account Record Page](https://help.salesforce.com/s/articleView?id=ind.comms_view_multi_site_orders_on_the_account_record_page.htm&release=264.0.0&type=5 "After you create and submit a master Order, you can view the Orders and related Assets on the record page of the Account associated with the original Opportunity.") for details about viewing the orders and related assets.