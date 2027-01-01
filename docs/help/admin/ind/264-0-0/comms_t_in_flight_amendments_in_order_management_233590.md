---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0f72b6974a06bb511a29f29424ad0a9546610605952517d1afd50bc065ece1e
title: In-flight Amendments in Order Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_in_flight_amendments_in_order_management_233590.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_in_flight_amendments_in_order_management_233590.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f21aed8cd7c8f01daaa26280188320e473813b5cfd37a9ea47a04c07c6c76263
description: Industries CPQ and Order Management allow a fulfillment operator to change a submitted order before it reaches the point of no return. These kinds of changes are called in-flight amendments.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# In-flight Amendments in Order Management

Industries CPQ and Order Management allow a fulfillment operator to change a submitted order before it reaches the point of no return. These kinds of changes are called in-flight amendments.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

This topic is relevant for fulfillment designers who must configure in-flight amendments in Order Management (OM). To actually amend or cancel an in-flight order, see either [Amend In-Flight Orders](https://help.salesforce.com/s/articleview?id=ind.comms_amend_in_flight_orders.htm) or [Cancel an In-Flight Order](https://help.salesforce.com/s/articleview?id=ind.comms_cancel_an_in_flight_order.htm)

- **[Considerations for Configuring In-Flight Amendments in OM](https://help.salesforce.com/s/articleView?id=ind.comms_t_considerations_for_configuring_in_flight_amendments_in_om_233597.htm&release=264.0.0&type=5)**  
    When you set up Order Management for in-flight amendments, you should take into account the point of no return (when orders can't be modified), amendment and rollback plans, supplemental orders, frozen orders, compensation, superseded order items, and updates to the orchestration plan.
- **[Workflow for amending an order](https://help.salesforce.com/s/articleView?id=ind.comms_t_workflow_for_amending_an_order_233627.htm&release=264.0.0&type=5)**  
    When a fulfillment operator clicks the Amend button on an order, the following things happen:
- **[Overview of Canceled and Amended In-Flight Orders in Order Management](https://help.salesforce.com/s/articleView?id=ind.comms_t_overview_of_canceled_and_amended_in_flight_orders_in_order_management_233647.htm&release=264.0.0&type=5)**  
    You can amend an in-flight order before it has reached the point of no return (PONR).
- **[Overview of Supplemental Order Decomposition](https://help.salesforce.com/s/articleView?id=ind.comms_t_overview_of_supplemental_order_decomposition_233970.htm&release=264.0.0&type=5)**  
    When a fulfillment operator amends an order while the order is "in-flight" (that is, it hasn't completed yet), then Vlocity creates a new supplemental order.
- **[Orchestration of Supplemental Orders](https://help.salesforce.com/s/articleView?id=ind.comms_t_orchestration_of_supplemental_orders_234166.htm&release=264.0.0&type=5)**  
    When a customer amends or cancels an order, a supplemental order is created. The original order's orchestration plan is updated to adapt to the new requirements of that supplemental order.
- **[Configuring OM for In-Flight Amendments](https://help.salesforce.com/s/articleView?id=ind.comms_t_configuring_om_for_in_flight_amendments_234400.htm&release=264.0.0&type=5)**  
    With Industries Order Management, Spring '20, you can cancel or amend submitted orders before they've reached the point of no return (PONR).
- **[Allow Supplemental Changes after PONR (Point of No Return)](https://help.salesforce.com/s/articleView?id=ind.comms_t_allow_supplemental_changes_after_ponrpoint_of_no_return__234861.htm&release=264.0.0&type=5)**  
    As of the Spring '22 release, you can allow an order to be changed, even after an item in the order has reached the point of no return. Select the **Force Supplementals** option on an order to allow that order to be amended.