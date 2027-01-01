---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53a95c59223308f0b335b08b5fdeb0d6f38623bd9f213c8628ca83e79ce450db
title: Considerations for Changing In-Flight Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_considerations_for_changing_in_flight_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_considerations_for_changing_in_flight_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da4fad84e45b12ba046411d516a6fe9dc8a08974b00d5befdea523124dd9b698
description: When you set up Dynamic Revenue Orchestrator (DRO) for in-flight order changes, it's important to understand exactly how DRO handles those changes.
products:
  - Revenue Cloud
release: "264"
---
# Considerations for Changing In-Flight Orders

When you set up Dynamic Revenue Orchestrator (DRO) for in-flight order changes, it's important to understand exactly how DRO handles those changes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of <span>Revenue Cloud</span> where Dynamic Revenue Orchestrator is enabled</td></tr></tbody></table>

## Amend or Cancel an In-Flight Order

A fulfillment designer defines how a fulfillment step is compensated or rolled back when the step is amended or canceled by configuring the Amend Step Group and Cancel Step Group in the fulfillment step definition.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note You can't partially or fully cancel an in-flight order in Revenue Cloud. If a line item reaches Point of No Return (PONR), DRO rejects the cancel request unless you override PONR when you submit the [supplemental order](https://help.salesforce.com/s/articleView?id=ind.dro_considerations_for_changing_in_flight_orders.htm&release=264.0.0&type=5) to DRO.

If a step is part of the same fulfillment plan as the submitted order, you can't amend an in-flight order through an autotask or callout.

## Compensation and Rollback Steps

When an in-flight change amends or cancels a fulfillment order, DRO activates the compensatory or rollback step group linked to the step that the plan has reached. The steps in each group compensate for the amended or canceled steps in the initial plan.

Amend Step Group

A group of steps added to compensate for the step that gets amended because of an in-flight change.

Cancel Step Group

A group of steps added to roll back the step that gets canceled because of an in-flight change. Reverse the order of step group execution by enabling the Execute Cancel Step Groups In Reverse Order option on the Fulfillment Step Dependency Definition page.

DRO inserts the Amend and Cancel step groups into the fulfillment plan between two steps. The groups go after a step in a terminal state, such as Completed or Amended, and before the next step in the Pending state.

To change an order that's already processing an in-flight change, define either the Amend Step Group or the Cancel Step Group to handle later changes.

## Supplemental Order Behavior for Amend and Cancel Steps

A supplemental order carries the in-flight changes to an order. Based on the source line item changes, a supplemental action amends or cancels the affected fulfillment steps in the original order's fulfillment plan.

Each fulfillment step has two configurations: an Amend Step Group for in-flight amendment and a Cancel Step Group for in-flight cancellation. When a supplemental action amends or cancels a step, DRO inserts the corresponding step group as compensatory steps. DRO doesn't execute a discarded step or insert a step group for it. The step stays in the plan with an updated status.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Amending or canceling a completed step doesn't automatically retrigger or recreate it in the fulfillment plan. DRO adds compensatory steps only when you explicitly configure an Amend Step Group or Cancel Step Group. If the step has no Amend Step Group or Cancel Step Group, the completed step remains unchanged.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note A supplemental action updates the step status with the changes captured for the related order line items and fulfillment order line items. It doesn't rerun the orchestration steps. To learn how step statuses change for each supplemental action, see the Step Status Changes from Supplemental Actions table in [Point of No Return State Propagation](https://help.salesforce.com/s/articleView?id=ind.dro_point_of_no_return_state_propagation.htm&release=264.0.0&type=5 "After an order item reaches Point of No Return (PONR), you can’t cancel or amend the order. When a PONR-marked fulfillment step transitions to an In Progress status, the PONR state change applies to the related commercial and technical products within the bundle, depending on the product type.").

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_warning.png)

Warning Configuring a large number of Amend and Cancel Step Groups can cause a fulfillment plan to reach the fulfillment platform's limit of 1,000 step groups. Both Amend and Cancel Step Groups count toward this limit. Define each group around only the steps that the change affects.

## Point of No Return

Define fulfillment steps as a Point of No Return (PONR). When an item in a product bundle reaches the PONR step, the items in the bundle can no longer be modified. However, items within the same order but outside the bundle remain eligible for amendment or cancellation.

## Point of No Return Override

If a step reaches PONR and you want to make some changes to the order line, DRO allows you to override the PONR setting. Achieve this override by passing parameters to the Submit Sales Transaction invocable action, specifically by enabling the allowOverrideOfPointOfNoReturn parameter.

See [Developer Documentation: Submit Sales Transaction](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/actions_obj_submit_sales_transaction.htm).

## Fulfillment Plan States: Freezing and Frozen

Fulfillment plans in DRO progress through various states that control order fulfillment. The Freezing and Frozen states are significant for applying in-flight order changes.

Freezing

The plan is paused but one or more steps in the plan are in progress. You can't submit in-flight change requests when the plan is in the Freezing state.

Frozen

All steps in the plan are completed or in the Pending state. To amend or cancel an in-flight order, the fulfillment plan must be in this state.

## Forcefully Freeze Plan During Execution

To change an in-flight order, the order must be in the Frozen state. But an order containing in-progress steps can't be frozen until the order steps are completed. A fulfillment designer can configure DRO to call the Freeze Sales Transaction invocable action, which forcefully completes the steps and changes the plan status to Frozen.

Configure the Force Plan Freeze During Execution option to determine whether the plan can be forcefully changed to the Frozen state. If you use this option, you must specify how to complete the step before resuming the plan.

#### See Also

- [Configure Inflight Plan Settings for a Fulfillment Step](https://help.salesforce.com/s/articleView?id=ind.dro_configure_inflight_plan_settings.htm&release=264.0.0&type=5 "As part of creating fulfillment steps, you can configure inflight plan settings to handle customer requests to add, amend, cancel, or otherwise change their order before the order is committed by a sales rep.")
- [In-Flight Order Change Example](https://help.salesforce.com/s/articleView?id=ind.dro_how_in_flight_order_changes_decompose.htm&release=264.0.0&type=5 "To help fulfillment designers understand how in-flight order changes work, refer to this example scenario.")