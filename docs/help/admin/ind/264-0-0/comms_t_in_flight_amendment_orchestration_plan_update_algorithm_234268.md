---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09c1bd181fb180c6132322d4ee59826dd2d5c38393c94cf4f97d25fbe128ebfc
title: In-Flight Amendment Orchestration Plan Update Algorithm
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_in_flight_amendment_orchestration_plan_update_algorithm_234268.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_in_flight_amendment_orchestration_plan_update_algorithm_234268.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3c5dba5e1330705b1063efcb7e65bfaf03002d236726edfb0c84cf463831a02
description: When a supplemental order has been submitted, OM updates the orchestration plan according to the algorithm described here.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# In-Flight Amendment Orchestration Plan Update Algorithm

When a supplemental order has been submitted, OM updates the orchestration plan according to the algorithm described here.

## Outline of the plan update algorithm

1. Identify the Insertion point. All of the newly added compensation items will depend on items in the Left Bound Set and items in the Right Bound Set will depend on them.
2. Start depth-first scanning for the plan starting from the initial item.
3. Check that the item is completed, and at least one of its dependent items is pending, then check whether any of those dependent items are compensating items (that is, check that compensatedOrchestrationItemId!=null).
    
    - If none of the dependencies are compensating items, add the item into the Left Bound Set and all of its pending dependencies into the Right Bound Set.
    - If any of the dependencies is compensating, scan through its direct and indirect dependencies for the first item that is both compensating and that none of its dependent items are compensating. Put this item into Left Bound Set and its dependencies into Right Bound Set.

## Example amendment

To illustrate how compensation for Amend is added, let's use the following plan as an example.

![A sample orchestration plan, showing commercial and technical products.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_orch_supp_plan.png)

All of the compensation are inserted between the most recent Frozen-Running or Completed items and their immediate dependencies. Let's refer to this position as Insertion Point.

Order Management adds compensation items according to the following logic.

1. **Credit Check** does not need any compensations so we need to advance to its dependencies.
2. **Design physical access** and **Ship Equipment** must be amended, so compensation items will be inserted for them. The most recent Completed items are **Provide physical access**, **Activate logical access** and **Ship Equipment** (the item that we are compensating).
3. Compensating items are added at the insertion point shown in figure 2.
    
    ![The plan with an arrow showing the insertion point of a compensating item.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_orch_supp_insertion.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
    
    Note
    
    Both compensating items (Amend physical access and Amend Equipment) depend on all of the most recent Completed items.
4. The compensation item is added for **Design logical access**. That item depends on **Design physical access**, so its compensation depends on the compensation for **Design physical access**.
    
    ![A chart showing an insertion point for a compensating item.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_orch_supp_design_access.png)

When any compensation items are inserted into the plan, they copy the Rollback Group Name from the item they are compensating. If the original item does not have a Rollback Group Name, a unique system-generated name is assigned and this name is also used for compensations. This is done to ensure that compensations are getting rolled back in a proper sequence. See [Creating a Rollback Group](https://help.salesforce.com/s/articleView?id=ind.comms_t_creating_a_rollback_group_234613.htm&release=264.0.0&type=5 "Rollback groups help you control the order in which items are rolled back when an order is canceled. You add a rollback group to the items that might be rolled back. (That is, you do not add a rollback group to the rollback item, but to the original item.)")

## Example Cancellation

Due to Rollback Group support, cancellations compensation is little more complicated. Let's assume that we have the following original order:

![A chart showing an order with various commercial and technical products.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_orch_cancel_plan.png)

1. The first compensation items are added after the completed items.
    
    ![The order with insertion points for compensating items.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_orch_cancel_stp1.png)
2. The compensation items are added for **Design logical access** and **Activate logical access**. These items depend on **Design physical access** and **Provide physical access**, so their compensating items depend on their compensating items.
3. Lastly, the **Install and test** item is moved to the **Discarded** state, and the plan is finished.
    
    ![The chart showing that the cancelled item is moved to the Discarded state.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_orch_cancel_stp3.png)

## Note about an exception to the rules

The rules described on this page cover the vast majority of use cases. But there's at least one scenario where the algorithm sometimes leads to an unwanted result: When integration with an external system is modeled as a combination of a callout and push events.

In that case, use a different configuration or integration pattern from the one outlined earlier.

More information:

In the following example, there's a callout with three push events (one push event for each of three features).![A chart with a callout and three push events (waiting for responses)](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_orch-algo-exception.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note C is the callout, and PE are the push events. Green tasks are complete, and blue tasks are still running.

In this example, the callout has completed and Industries OM is waiting for the external system notifications for the billing response for each feature. If the customer cancels one of the features right now, then a supplemental order is prepared and submitted:![The order is canceled, as described in the text. One of the push events hasn't received a response from the external system.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_orch-algo-exception2.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note Blue tasks are running. Yellow is amended. Black is canceled. White is pending.

The insertion point is identified as being after the running tasks, so the callout compensation item is placed there. That means that the external system isn't notified about the change until after the original request is fully processed.

Typically, that's not the desired outcome, so in that case, we recommend that you use a different fulfillment configuration.