---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35feab95c87c8ef7c3709f4f660d9013ea465b6a9cc4c0aa6f79d270467bf5b7
title: Overview of Canceled and Amended In-Flight Orders in Order Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_overview_of_canceled_and_amended_in_flight_orders_in_order_management_233647.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_overview_of_canceled_and_amended_in_flight_orders_in_order_management_233647.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a810dc7192defa2c3543fb20409813b86d9b28aaa86bafc31d11ad6e540526be
description: You can amend an in-flight order before it has reached the point of no return (PONR).
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Overview of Canceled and Amended In-Flight Orders in Order Management

You can amend an in-flight order before it has reached the point of no return (PONR).

When a fulfillment operator clicks the **Amend** or **Cancel** button on an order in CPQ, Order Management immediately freezes the order, changing the state of many orchestration items (completed items are not changed). Then the operator submits a supplemental order, which supersedes the original order. Completed orchestration items are associated with the original order.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

For information about canceling an in-flight order in CPQ, see [Cancel an In-Flight Order](https://help.salesforce.com/s/articleview?id=ind.comms_cancel_an_in_flight_order.htm)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note State changes apply only to original orchestration items from the original order. Compensating items aren't affected by Amend or Cancel.

Order Management associates the original orchestration plan with the supplemental order, updates the orchestration plan, and then follows the workflow in the rollback or amendment plans. See [Configuring Plan Definitions for Rollback or Amendment](https://help.salesforce.com/s/articleView?id=ind.comms_t_configuring_plan_definitions_for_rollback_or_amendment_234531.htm&release=264.0.0&type=5 "You can configure an orchestration plan definition to act as a rollback or amendment plan definition. These plans orchestrate the rollback or amendment of orchestration items when an order is canceled or amended.")

Order Management moves orchestration items into different states depending on the logic in Orchestration Plan Update algorithm. See [In-Flight Amendment Orchestration Plan Update Algorithm](https://help.salesforce.com/s/articleView?id=ind.comms_t_in_flight_amendment_orchestration_plan_update_algorithm_234268.htm&release=264.0.0&type=5 "When a supplemental order has been submitted, OM updates the orchestration plan according to the algorithm described here.")

Order Management adds a note to any manual task that was running when the supplemental order was submitted. This note is in the **Notes & Attachments** section of the task, and explains that the order has changed.

**Common state changes when a supplemental order is submitted**

To see examples and descriptions of orchestration item states, see [Orchestration Item States](https://help.salesforce.com/s/articleView?id=ind.comms_t_orchestration_item_states_231740.htm&release=264.0.0&type=5 "Each orchestration item in an orchestration plan is given a color that indicates its state. You can glance at the orchestration plan to get an idea of the states of the items in that plan.")

- Items being amended that were already complete move from the **Completed** state to the **Amended** state. These items are yellow.
- Items being amended (except for manual tasks) that were previously running and then frozen when the Amend button was clicked (and are therefore in the Frozen-Running state) are moved from the **Completed** state to the **Amended** state.
    
    - Manual tasks are moved back into the Running state, with the amended attributes.
- Items that are no longer required, but have already completed, move to the **Canceled** state. These items are black.
- Items that were not yet started (those items in the Pending or Ready states) are discarded, and move to the **Discarded** state. These items are brown.
- Items that had already failed before the order was canceled are moved to the **Failed Discarded** state. These items are rust-colored.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
    
    Note
    
    If the Failed Discarded item is a callout or autotask, then a manual task is added as a compensating item to help the fulfillment operator remember to check for any fallout.
    
    If you don't want this manual task to be added, delete the **Resolve Fallout** item definition from the **Resolve Orchestration Fallouts** orchestration plan definition. See [Delete the Resolve Fallout Orchestration Item Definition](https://help.salesforce.com/s/articleView?id=ind.comms_t_delete_the_resolve_fallout_orchestration_item_definition_238339.htm&release=264.0.0&type=5 "If a callout or autotask has failed before an order is canceled, OM moves that item to a Failed Discarded state, and adds a manual task to check for fallout. If you'd rather that OM didn't add that manual task, you can delete its definition from the relevant orchestration plan.")

## Complete table of state changes

The following table shows how state changes are applied by Order Management.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Orchestration Item State Changes for In-Flight Amendments">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35608e228">
              <p style="margin-bottom:0;">Type of Orchestration Item</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35608e234">
              <p style="margin-bottom:0;">State after the Amend or Cancel button is clicked</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35608e240">
              <p style="margin-bottom:0;">Type of change requested in supplemental order</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35608e246">
              <p style="margin-bottom:0;">Result</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Type of Orchestration Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e228 ">
              <p style="margin-bottom:0;">Any (except Manual Task)</p>
            </td>

            <td data-label="State after the Amend or Cancel button is clicked" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e234 ">
              <p style="margin-bottom:0;">Frozen-Running</p>
            </td>

            <td data-label="Type of change requested in supplemental order" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e240 ">
              <p style="margin-bottom:0;">Amend</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e246 ">
              <p style="margin-bottom:0;">Moved to the Running state, and compensating items are added to the orchestration plan</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type of Orchestration Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e228 ">
              <p style="margin-bottom:0;">Any (except Push Events)</p>
            </td>

            <td data-label="State after the Amend or Cancel button is clicked" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e234 ">
              <p style="margin-bottom:0;">Frozen</p>
            </td>

            <td data-label="Type of change requested in supplemental order" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e240 ">
              <p style="margin-bottom:0;">No Change</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e246 ">
              <p style="margin-bottom:0;">Associated with its corresponding supplemental order items</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type of Orchestration Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e228 ">
              <p style="margin-bottom:0;">Any (except Push Events)</p>
            </td>

            <td data-label="State after the Amend or Cancel button is clicked" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e234 ">
              <p style="margin-bottom:0;">Frozen-Running</p>
            </td>

            <td data-label="Type of change requested in supplemental order" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e240 ">
              <p style="margin-bottom:0;">No Change</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e246 ">
              <p style="margin-bottom:0;">Remains in a Running state. Remains associated with a superseded (original) order.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type of Orchestration Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e228 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

            <td data-label="State after the Amend or Cancel button is clicked" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e234 ">
              <p style="margin-bottom:0;">Frozen</p>
            </td>

            <td data-label="Type of change requested in supplemental order" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e240 ">
              <p style="margin-bottom:0;">Cancel</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e246 ">
              <p style="margin-bottom:0;">Discarded</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type of Orchestration Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e228 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

            <td data-label="State after the Amend or Cancel button is clicked" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e234 ">
              <p style="margin-bottom:0;">Discarded</p>
            </td>

            <td data-label="Type of change requested in supplemental order" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e240 ">
              <p style="margin-bottom:0;">No Change or Amend</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e246 ">
              <p style="margin-bottom:0;">Remains in Discarded state</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type of Orchestration Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e228 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

            <td data-label="State after the Amend or Cancel button is clicked" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e234 ">
              <p style="margin-bottom:0;">Failed Discarded</p>
            </td>

            <td data-label="Type of change requested in supplemental order" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e240 ">
              <p style="margin-bottom:0;">No Change or Amend</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e246 ">
              <p style="margin-bottom:0;">Remains in Failed Discarded state</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type of Orchestration Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e228 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

            <td data-label="State after the Amend or Cancel button is clicked" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e234 ">
              <p style="margin-bottom:0;">Frozen-Running</p>
            </td>

            <td data-label="Type of change requested in supplemental order" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e240 ">
              <p style="margin-bottom:0;">Cancel</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e246 ">
              <p style="margin-bottom:0;">Moved to Canceled state. Follows the logic of the associated rollback plan.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type of Orchestration Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e228 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

            <td data-label="State after the Amend or Cancel button is clicked" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e234 ">
              <p style="margin-bottom:0;">Frozen-Scheduled</p>
            </td>

            <td data-label="Type of change requested in supplemental order" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e240 ">
              <p style="margin-bottom:0;">Cancel</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e246 ">
              <p style="margin-bottom:0;">Discarded</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type of Orchestration Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e228 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

            <td data-label="State after the Amend or Cancel button is clicked" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e234 ">
              <p style="margin-bottom:0;">Frozen-Scheduled</p>
            </td>

            <td data-label="Type of change requested in supplemental order" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e240 ">
              <p style="margin-bottom:0;">No Change</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e246 ">
              <p style="margin-bottom:0;">Scheduled</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type of Orchestration Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e228 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

            <td data-label="State after the Amend or Cancel button is clicked" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e234 ">
              <p style="margin-bottom:0;">Completed</p>
            </td>

            <td data-label="Type of change requested in supplemental order" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e240 ">
              <p style="margin-bottom:0;">Amend</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e246 ">
              <p style="margin-bottom:0;">Moved to Amended and compensating items are added to the orchestration plan</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type of Orchestration Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e228 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

            <td data-label="State after the Amend or Cancel button is clicked" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e234 ">
              <p style="margin-bottom:0;">Completed</p>
            </td>

            <td data-label="Type of change requested in supplemental order" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e240 ">
              <p style="margin-bottom:0;">No Change</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e246 ">
              <p style="margin-bottom:0;">Remains in Completed state</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type of Orchestration Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e228 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

            <td data-label="State after the Amend or Cancel button is clicked" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e234 ">
              <p style="margin-bottom:0;">Frozen-Failed</p>
            </td>

            <td data-label="Type of change requested in supplemental order" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e240 ">
              <p style="margin-bottom:0;">No Change</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e246 ">
              <p style="margin-bottom:0;">Returns to Failed state and associated with its supplemental order item</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type of Orchestration Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e228 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

            <td data-label="State after the Amend or Cancel button is clicked" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e234 ">
              <p style="margin-bottom:0;">Frozen-Fatally Failed</p>
            </td>

            <td data-label="Type of change requested in supplemental order" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e240 ">
              <p style="margin-bottom:0;">No Change</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e246 ">
              <p style="margin-bottom:0;">Returns to Fatally Failed state and associated with its supplemental order item</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type of Orchestration Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e228 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

            <td data-label="State after the Amend or Cancel button is clicked" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e234 ">
              <p style="margin-bottom:0;">Frozen-Failed or Frozen-Fatally Failed</p>
            </td>

            <td data-label="Type of change requested in supplemental order" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e240 ">
              <p style="margin-bottom:0;">Amend</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e246 ">
              <p style="margin-bottom:0;">Remains in Failed to Fatally Failed state. Remains associated with a superseded (original) order.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type of Orchestration Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e228 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

            <td data-label="State after the Amend or Cancel button is clicked" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e234 ">
              <p style="margin-bottom:0;">Frozen-Failed or Frozen-Fatally Failed</p>
            </td>

            <td data-label="Type of change requested in supplemental order" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e240 ">
              <p style="margin-bottom:0;">Cancel</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e246 ">
              <p>Move into Failed Discarded state.</p>
              <p style="margin-bottom:0;" id="comms_t_overview_of_canceled_and_amended_in_flight_orders_in_order_management_233647__uuid-7a97a78e-f45a-21a8-fd38-2dcaa307e25a_para-idm283201672207630"><a name="comms_t_overview_of_canceled_and_amended_in_flight_orders_in_order_management_233647__uuid-7a97a78e-f45a-21a8-fd38-2dcaa307e25a_para-idm283201672207630"><!-- --></a>A manual task is added as a compensating item to ensure that the fulfillment operator checks for any fallout.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type of Orchestration Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e228 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

            <td data-label="State after the Amend or Cancel button is clicked" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e234 ">
              <p style="margin-bottom:0;">Canceled</p>
            </td>

            <td data-label="Type of change requested in supplemental order" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e240 ">
              <p style="margin-bottom:0;">Amend</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e246 ">
              <p style="margin-bottom:0;">Remains in Canceled state. A copy of the orchestration item is added and associated with a supplemental order.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type of Orchestration Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e228 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

            <td data-label="State after the Amend or Cancel button is clicked" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e234 ">
              <p style="margin-bottom:0;">Amended</p>
            </td>

            <td data-label="Type of change requested in supplemental order" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e240 ">
              <p>Cancel</p>
              <p style="margin-bottom:0;">(cancel a previously amended order)</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e246 ">
              <p style="margin-bottom:0;">Moved to Canceled state and compensating items are added to the orchestration plan</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type of Orchestration Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e228 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

            <td data-label="State after the Amend or Cancel button is clicked" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e234 ">
              <p style="margin-bottom:0;">Amended</p>
            </td>

            <td data-label="Type of change requested in supplemental order" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e240 ">
              <p>Amend</p>
              <p style="margin-bottom:0;">(amend a previous amend order)</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e246 ">
              <p style="margin-bottom:0;">Remains in Amended state and compensating items are added to the orchestration plan</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type of Orchestration Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e228 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

            <td data-label="State after the Amend or Cancel button is clicked" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e234 ">
              <p style="margin-bottom:0;">Amended</p>
            </td>

            <td data-label="Type of change requested in supplemental order" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e240 ">
              <p>No Change</p>
              <p style="margin-bottom:0;">(don't change a previous amend order)</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e246 ">
              <p style="margin-bottom:0;">Remains in Amended state</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type of Orchestration Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e228 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

            <td data-label="State after the Amend or Cancel button is clicked" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e234 ">
              <p style="margin-bottom:0;">Canceled</p>
            </td>

            <td data-label="Type of change requested in supplemental order" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e240 ">
              <p>No Change</p>
              <p style="margin-bottom:0;">(don't change a previously canceled order)</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e246 ">
              <p style="margin-bottom:0;">Remains in Canceled state</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type of Orchestration Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e228 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

            <td data-label="State after the Amend or Cancel button is clicked" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e234 ">
              <p style="margin-bottom:0;">Discarded</p>
            </td>

            <td data-label="Type of change requested in supplemental order" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e240 ">
              <p>No Change</p>
              <p style="margin-bottom:0;">(don't change a previously discarded order)</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e246 ">
              <p style="margin-bottom:0;">Remains in&nbsp;Discarded&nbsp;state</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type of Orchestration Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e228 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

            <td data-label="State after the Amend or Cancel button is clicked" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e234 ">
              <p style="margin-bottom:0;">Failed Discarded</p>
            </td>

            <td data-label="Type of change requested in supplemental order" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e240 ">
              <p>No Change</p>
              <p style="margin-bottom:0;">(don't change a previously failed order)</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e246 ">
              <p style="margin-bottom:0;">Remains in Failed&nbsp;Discarded&nbsp;state</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type of Orchestration Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e228 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

            <td data-label="State after the Amend or Cancel button is clicked" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e234 ">
              <p style="margin-bottom:0;">Failed Discarded</p>
            </td>

            <td data-label="Type of change requested in supplemental order" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e240 ">
              <p style="margin-bottom:0;">Amend</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e246 ">
              <p style="margin-bottom:0;">Remains in Failed Discarded state. A copy of the orchestration item is added and associated with a supplemental order.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type of Orchestration Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e228 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

            <td data-label="State after the Amend or Cancel button is clicked" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e234 ">
              <p style="margin-bottom:0;">Skipped</p>
            </td>

            <td data-label="Type of change requested in supplemental order" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e240 ">
              <p style="margin-bottom:0;">Cancel</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e246 ">
              <p style="margin-bottom:0;">Moved to Canceled</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type of Orchestration Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e228 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

            <td data-label="State after the Amend or Cancel button is clicked" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e234 ">
              <p style="margin-bottom:0;">Skipped</p>
            </td>

            <td data-label="Type of change requested in supplemental order" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e240 ">
              <p style="margin-bottom:0;">Amend</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e246 ">
              <p style="margin-bottom:0;">Remains in a Skipped state. A copy of the orchestration item is added and associated with a supplemental order.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type of Orchestration Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e228 ">
              <p style="margin-bottom:0;">Callout or Autotask</p>
            </td>

            <td data-label="State after the Amend or Cancel button is clicked" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e234 ">
              <p style="margin-bottom:0;">Skipped</p>
            </td>

            <td data-label="Type of change requested in supplemental order" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e240 ">
              <p style="margin-bottom:0;">No Change</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e246 ">
              <p style="margin-bottom:0;">Add an item and associate it with its supplemental order item</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type of Orchestration Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e228 ">
              <p style="margin-bottom:0;">Callout or Autotask</p>
            </td>

            <td data-label="State after the Amend or Cancel button is clicked" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e234 ">
              <p style="margin-bottom:0;">Completed</p>
            </td>

            <td data-label="Type of change requested in supplemental order" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e240 ">
              <p style="margin-bottom:0;">Canceled</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e246 ">
              <p style="margin-bottom:0;">Moved to Canceled and rolled back as described in the rollback plan</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type of Orchestration Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e228 ">
              <p style="margin-bottom:0;">Manual Task</p>
            </td>

            <td data-label="State after the Amend or Cancel button is clicked" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e234 ">
              <p style="margin-bottom:0;">Frozen-Running</p>
            </td>

            <td data-label="Type of change requested in supplemental order" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e240 ">
              <p style="margin-bottom:0;">Amend</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e246 ">
              <p style="margin-bottom:0;">Moved to Running and associated with its supplemental order item</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type of Orchestration Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e228 ">
              <p style="margin-bottom:0;">Push Event</p>
            </td>

            <td data-label="State after the Amend or Cancel button is clicked" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e234 ">
              <p style="margin-bottom:0;">Frozen-Running</p>
            </td>

            <td data-label="Type of change requested in supplemental order" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e240 ">
              <p style="margin-bottom:0;">No Change</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e246 ">
              <p style="margin-bottom:0;">Remains in a Running state. Supplemental order items are added to the Push Event's Source Line Items. This ensures that the Push Event is completed when either the Line Item or Fulfillment Request Line satisfies the condition.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type of Orchestration Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e228 ">
              <p style="margin-bottom:0;">Push Event</p>
            </td>

            <td data-label="State after the Amend or Cancel button is clicked" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e234 ">
              <p style="margin-bottom:0;">Frozen</p>
            </td>

            <td data-label="Type of change requested in supplemental order" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e240 ">
              <p style="margin-bottom:0;">No change</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d35608e246 ">
              <p style="margin-bottom:0;">Supplemental order items are added to the Push Event's Source Line Items. This ensures that the Push Event is completed when either the Line Item or Fulfillment Request Line satisfies the condition</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note Push Events are associated with both original and supplemental line items. All other orchestration items either remain linked to the original line item or reassigned to the supplemental line item.