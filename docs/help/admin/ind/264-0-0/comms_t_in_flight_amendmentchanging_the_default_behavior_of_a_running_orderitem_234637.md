---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2131a3f15f26b916e7f9aeed24799fb942510ed3123698f27e85c36924fed335
title: "In-Flight Amendment: Changing the Default Behavior of a Running Order Item"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_in_flight_amendmentchanging_the_default_behavior_of_a_running_orderitem_234637.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_in_flight_amendmentchanging_the_default_behavior_of_a_running_orderitem_234637.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f7632dad9d390b8db69b39e4bdb911a0ca0e88b2e00e042c2dd855240827e8d
description: You can change the default behavior of a running order item so that it is frozen when an order is canceled or being otherwise amended. The default behavior is that it keeps running.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# In-Flight Amendment: Changing the Default Behavior of a Running Order Item

You can change the default behavior of a running order item so that it is frozen when an order is canceled or being otherwise amended. The default behavior is that it keeps running.

By default, if an orchestration item is running, then it is allowed to continue running until it finishes, even if the order is canceled or amended. For example, if the orchestration item is waiting for a response from an external system, it might be dangerous to freeze that item, as the system is not aware of the result yet. But you can change the default behavior for an item by setting its behavior to **Smart Freeze**.

Select **Smart Freeze** in the Cancel/Amend Behavior field on the orchestration item definition page.

In the running plan, the following things apply in the case of a supplemental order request:

- For any Orchestration Item in Running state, Order Management checks the Cancel/Amend behavior field on the Orchestration Item Definition. If the value is "Smart Freeze”, the corresponding Orchestration Item is moved to Frozen-Running state.
- The plan is considered frozen if it has Orchestration Items in Completed, Frozen, Frozen-Running, Frozen-Failed, Frozen-Fatally Failed, Skipped, and Canceled states.
- If you create an order with the source product and submit the order, and if one of the Orchestration Items in the plan fails before the plan completes, when you cancel the order from Vlocity Cart, the plan freezes and the failed orchestration item is in **Frozen-Failed** state. If you navigate to the failed Orchestration Item and attempt to retry it, an error message appears.

During unfreeze, Orchestration Items in Frozen-Running state are transitioned following the rules in this table:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Orchestration Item State Changes from Frozen-Running">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42040e70">
              <p style="margin-bottom:0;">Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42040e75">
              <p style="margin-bottom:0;">Supplemental Action</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42040e80">
              <p style="margin-bottom:0;">New State</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42040e70 ">
              <p style="margin-bottom:0;">Manual Task</p>
            </td>
            <td data-label="Supplemental Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d42040e75 ">
              <p style="margin-bottom:0;">Cancel</p>
            </td>
            <td data-label="New State" class="slds-cell-wrap" style="vertical-align:top;" headers="d42040e80 ">
              <p style="margin-bottom:0;">Canceled</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42040e70 ">
              <p style="margin-bottom:0;">Manual Task</p>
            </td>
            <td data-label="Supplemental Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d42040e75 ">
              <p style="margin-bottom:0;">Amend</p>
            </td>
            <td data-label="New State" class="slds-cell-wrap" style="vertical-align:top;" headers="d42040e80 ">
              <p style="margin-bottom:0;">Running</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42040e70 ">
              <p style="margin-bottom:0;">Callout, Autotask, Milestone, or Push Event</p>
            </td>
            <td data-label="Supplemental Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d42040e75 ">
              <p style="margin-bottom:0;">Cancel</p>
            </td>
            <td data-label="New State" class="slds-cell-wrap" style="vertical-align:top;" headers="d42040e80 ">
              <p style="margin-bottom:0;">Cancel</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42040e70 ">
              <p style="margin-bottom:0;">Callout, Autotask, Milestone, or Push Event</p>
            </td>
            <td data-label="Supplemental Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d42040e75 ">
              <p style="margin-bottom:0;">Amend</p>
            </td>
            <td data-label="New State" class="slds-cell-wrap" style="vertical-align:top;" headers="d42040e80 ">
              <p style="margin-bottom:0;">Amended</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42040e70 ">
              <p style="margin-bottom:0;">Any</p>
            </td>
            <td data-label="Supplemental Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d42040e75 ">
              <p style="margin-bottom:0;">No Change</p>
            </td>
            <td data-label="New State" class="slds-cell-wrap" style="vertical-align:top;" headers="d42040e80 ">
              <p style="margin-bottom:0;">Running</p>
            </td>
          </tr>
        </tbody>
      </table>

If the item is moved to Canceled state, the original callout result/push event received after that state change is logged as a warning and is not processed, for example, no additional rollback is initiated. The customer system is expected to handle such cases.

As part of a rollback action in an order cancel scenario, Order Management can pass an action parameter to an implementation of a system interface. The action for all Order Items in the outgoing request is then overridden with the contents of this parameter.

If you use out of the box integration adapters to pass an action parameter, then the action for all order items in the outgoing request is overridden with the contents of the given parameter.

## Use cases for changing the default behavior

Some Order Management implementations are integrated with downstream systems that support sophisticated Supplemental Orders management. If so, you can configure Order Management to freeze an orchestration item before a response is received from the external fulfillment system. In this case, OM assumes that there's enough information to continue the rollback, even without allowing the item to finish.

You can set up this behavior for any running task, but the most common scenario is a long-running one, such as a push event or callout.

If a push event is waiting for a condition to be completed, the event can be paused cleanly. If the original workflow is unfrozen, it can go back to running state. If the condition has been met in the meantime, the process can move to the next step.

For example, an order may be open due to a Push Event waiting to receive a message from a fulfillment system that has completed the order item and will complete the overall order only when all order items have been completed.

In another case, you may have two activities occurring in parallel at the moment of a Supplemental Order. Those activities may be Fulfillment and Equipment Delivery.

A Fulfillment call has a couple of Push Events initiated by the fulfillment system when the corresponding stages are completed. A Deliver Equipment call to a logistics system is an asynchronous call with a callback.

Both of these calls are lengthy, such as a few days or even weeks, so it does not make sense to wait for them to complete so you can freeze the plan. If both the fulfillment and logistics systems have supplemental changes, then you do not have to wait for the corresponding running Orchestration Items to complete.