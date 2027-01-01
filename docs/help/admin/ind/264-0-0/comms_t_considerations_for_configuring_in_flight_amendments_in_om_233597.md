---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 149e6826b455057c6efee907b5e32395b0969699aac0bf7a34d18401cdb97bd0
title: Considerations for Configuring In-Flight Amendments in OM
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_considerations_for_configuring_in_flight_amendments_in_om_233597.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_considerations_for_configuring_in_flight_amendments_in_om_233597.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7cf9fdf7a2117caa05c79d9f98c94f20db7104f640e1dfc43d55f174975c9630
description: When you set up Order Management for in-flight amendments, you should take into account the point of no return (when orders can't be modified), amendment and rollback plans, supplemental orders, frozen orders, compensation, superseded order items, and updates to the orchestration plan.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Considerations for Configuring In-Flight Amendments in OM

When you set up Order Management for in-flight amendments, you should take into account the point of no return (when orders can't be modified), amendment and rollback plans, supplemental orders, frozen orders, compensation, superseded order items, and updates to the orchestration plan.

- Point of No Return (PONR): You can configure orchestration items as PONR. Once a PONR item reaches the running state, then the entire bundle containing that item can no longer be changed. However, it's possible that other items in the order can still be changed. See [Configuring the Point of No Return (PONR)](https://help.salesforce.com/s/articleView?id=ind.comms_t_configuring_the_point_of_no_returnponr__234415.htm&release=264.0.0&type=5 "As a fulfillment designer, you can set an order item to be a point-of-no-return (PONR). Once an item has reached the PONR, it can't be canceled or otherwise amended unless you've selected the Force Supplementals option for that order, which is available in the Spring '22 release.").
- Amendment plans and rollback plans: An amendment plan is an orchestration plan that's put into effect when an order item is amended. A rollback plan is the same, but only for canceling orders or order items. See [Configuring Plan Definitions for Rollback or Amendment](https://help.salesforce.com/s/articleView?id=ind.comms_t_configuring_plan_definitions_for_rollback_or_amendment_234531.htm&release=264.0.0&type=5 "You can configure an orchestration plan definition to act as a rollback or amendment plan definition. These plans orchestrate the rollback or amendment of orchestration items when an order is canceled or amended.").
- Supplemental orders: A supplemental order is created as soon as a fulfillment operator clicks the **Amend** or **Cancel** button. This order looks like the original order, but can be amended by the operator. Once submitted, the supplemental order supersedes the original order. See [In-Flight Amendments](https://help.salesforce.com/s/articleview?id=ind.comms_t_in_flight_amendments_183332.htm).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
    
    Note You can't cancel or amend an order from within an autotask or callout that's in the same orchestration plan as the submit order.
- Frozen orders: Order Management freezes the original order as soon as the **Amend** or **Cancel** button is clicked, except that running items are allowed to finish. If you'd prefer that running items become frozen as well, you can change that setting. If you do so, then those items are moved to the Frozen-Running state until processed by OM. See [In-Flight Amendment: Changing the Default Behavior of a Running Order Item.](https://help.salesforce.com/s/articleView?id=ind.comms_t_in_flight_amendmentchanging_the_default_behavior_of_a_running_orderitem_234637.htm&release=264.0.0&type=5 "You can change the default behavior of a running order item so that it is frozen when an order is canceled or being otherwise amended. The default behavior is that it keeps running.")
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
    
    Note
    
    A note is added to the **Notes & Attachments** section of any manual task that is running when a supplemental order is submitted. This note explains that the order has changed.
- Compensation: Compensation refers to the necessary changes that OM puts into place to complete the amendment to the order. For example, if the amendment is to add a product to an order, then a new ADD item in orchestration is a compensation item.
- Original orders and order items are superseded: When the supplemental order is submitted, OM compares the differences between the supplemental order and the original order, then creates a new decomposition plan to supersede the original. The original order items remain in the new plan, but are themselves superseded by new supplemental actions. See [Overview of Supplemental Order Decomposition](https://help.salesforce.com/s/articleView?id=ind.comms_t_overview_of_supplemental_order_decomposition_233970.htm&release=264.0.0&type=5 "When a fulfillment operator amends an order while the order is \"in-flight\" (that is, it hasn't completed yet), then Vlocity creates a new supplemental order.")
- The orchestration plan is updated: OM creates a new orchestration plan that replaces the original one, and contains the original actions and the ones that supersede them. See [Orchestration of Supplemental Orders](https://help.salesforce.com/s/articleView?id=ind.comms_t_orchestration_of_supplemental_orders_234166.htm&release=264.0.0&type=5 "When a customer amends or cancels an order, a supplemental order is created. The original order's orchestration plan is updated to adapt to the new requirements of that supplemental order.")