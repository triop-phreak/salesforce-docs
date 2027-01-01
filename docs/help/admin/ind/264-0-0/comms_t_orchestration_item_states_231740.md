---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7928965c9ccfeb5a91e69efa7cbaa2f1004256868560843ee88633e37ffd97f1
title: Orchestration Item States
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_orchestration_item_states_231740.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_orchestration_item_states_231740.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 449b09d7777a1dec8c7294d0169b2be9bd544d4a4769f681d25f8a8ae5c994e1
description: Each orchestration item in an orchestration plan is given a color that indicates its state. You can glance at the orchestration plan to get an idea of the states of the items in that plan.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Orchestration Item States

Each orchestration item in an orchestration plan is given a color that indicates its state. You can glance at the orchestration plan to get an idea of the states of the items in that plan.

This table describes each state with a description of what that state means in the orchestration process.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

Orchestration item states are managed by Order Management. Other than marking a callout as failed, you should never personally change the state of an orchestration item. Doing so leads to failed orders.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Orchestration States">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47134e37">
            <p style="margin-bottom:0;">Image and name of State</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47134e40">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Image and name of State" class="slds-cell-wrap" style="vertical-align:top;" headers="d47134e37 ">
            <div><a name="comms_t_orchestration_item_states_231740__uuid-e3354148-8a1b-368a-4080-dab732d08896-en.png__d42e499210a1310"><!-- --></a><img id="comms_t_orchestration_item_states_231740__uuid-e3354148-8a1b-368a-4080-dab732d08896-en.png__d42e499210a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_state_amended.png" alt="The Amended Orchestration Item State"></div>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47134e40 ">
            <p style="margin-bottom:0;"> <strong class="uicontrol">Amended</strong>: This item has been amended by a supplemental order. This item isn't executed. Depending on whether an amend orchestration plan requires it, a new supplemental order item might be created to represent the new, amended, order requirements.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Image and name of State" class="slds-cell-wrap" style="vertical-align:top;" headers="d47134e37 ">
            <div><a name="comms_t_orchestration_item_states_231740__uuid-905b9b6b-2452-5afd-3b70-cfdaaf0ba038-en.png__d42e499218a1310"><!-- --></a><img id="comms_t_orchestration_item_states_231740__uuid-905b9b6b-2452-5afd-3b70-cfdaaf0ba038-en.png__d42e499218a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_state_canceled.png" alt="The Canceled Orchestration Item State"></div>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47134e40 ">
            <p style="margin-bottom:0;"> <strong class="uicontrol">Canceled</strong>: This item has been canceled.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Image and name of State" class="slds-cell-wrap" style="vertical-align:top;" headers="d47134e37 ">
            <div><a name="comms_t_orchestration_item_states_231740__uuid-a4514c77-8dad-54f5-eae6-06315fbd7f51-en.png__d42e499226a1310"><!-- --></a><img id="comms_t_orchestration_item_states_231740__uuid-a4514c77-8dad-54f5-eae6-06315fbd7f51-en.png__d42e499226a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_state_completed.png" alt="The Completed Orchestration Item State"></div>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47134e40 ">
            <p style="margin-bottom:0;"> <strong class="uicontrol">Completed</strong>: This item has been completed.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Image and name of State" class="slds-cell-wrap" style="vertical-align:top;" headers="d47134e37 ">
            <div><a name="comms_t_orchestration_item_states_231740__uuid-67d3cf29-6e94-b51c-fdae-f7ffc53144e2-en.png__d42e499234a1310"><!-- --></a><img id="comms_t_orchestration_item_states_231740__uuid-67d3cf29-6e94-b51c-fdae-f7ffc53144e2-en.png__d42e499234a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_state_discarded.png" alt="The Discarded Orchestration Item State"></div>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47134e40 ">
            <p style="margin-bottom:0;"> <strong class="uicontrol">Discarded</strong>: This item hadn't been executed when a supplemental order required that it be canceled. This item isn't executed.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Image and name of State" class="slds-cell-wrap" style="vertical-align:top;" headers="d47134e37 ">
            <div><a name="comms_t_orchestration_item_states_231740__uuid-ce88f3ad-123e-021f-227d-4b2e68af41f0-en.png__d42e499242a1310"><!-- --></a><img id="comms_t_orchestration_item_states_231740__uuid-ce88f3ad-123e-021f-227d-4b2e68af41f0-en.png__d42e499242a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_state_failed.png" alt="The Failed Orchestration Item State"></div>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47134e40 ">
            <p style="margin-bottom:0;"> <strong class="uicontrol">Failed</strong>: This item has failed and will be retried. Note: This state and "Fatally Failed" appear in the same color.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Image and name of State" class="slds-cell-wrap" style="vertical-align:top;" headers="d47134e37 ">
            <div><a name="comms_t_orchestration_item_states_231740__uuid-218e0d04-c50d-a29b-20a0-bacfa98b1dec-en.png__d42e499250a1310"><!-- --></a><img id="comms_t_orchestration_item_states_231740__uuid-218e0d04-c50d-a29b-20a0-bacfa98b1dec-en.png__d42e499250a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_state_failed_discarded.png" alt="The Failed Discarded Orchestration Item State"></div>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47134e40 ">
            <p style="margin-bottom:0;"> <strong class="uicontrol">Failed Discarded</strong>: This item has failed and a supplemental order specifies that it's not needed.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Image and name of State" class="slds-cell-wrap" style="vertical-align:top;" headers="d47134e37 ">
            <div><a name="comms_t_orchestration_item_states_231740__uuid-65010d45-5192-6279-f13b-61359d60c618-en.png__d42e499258a1310"><!-- --></a><img id="comms_t_orchestration_item_states_231740__uuid-65010d45-5192-6279-f13b-61359d60c618-en.png__d42e499258a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_state_fatally_failed.png" alt="The Fatally Failed Orchestration Item State"></div>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47134e40 ">
            <p style="margin-bottom:0;"> <strong class="uicontrol">Fatally Failed</strong>: This item has failed and retries have failed as well, so the item will not be executed. Note: This state and "Failed" appear in the same color.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Image and name of State" class="slds-cell-wrap" style="vertical-align:top;" headers="d47134e37 ">
            <div><a name="comms_t_orchestration_item_states_231740__uuid-434c075e-04bf-228a-9450-395753f622b6-en.png__d42e499266a1310"><!-- --></a><img id="comms_t_orchestration_item_states_231740__uuid-434c075e-04bf-228a-9450-395753f622b6-en.png__d42e499266a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_state_frozen.png" alt="The Frozen Orchestration Item State"></div>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47134e40 ">
            <p style="margin-bottom:0;"> <strong class="uicontrol">Frozen</strong>: This item is temporarily frozen because a fulfillment operator has begun the process to amend or cancel an order.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Image and name of State" class="slds-cell-wrap" style="vertical-align:top;" headers="d47134e37 ">
            <div><a name="comms_t_orchestration_item_states_231740__uuid-e4e563b4-8bfa-960c-18c1-c159381421d0-en.png__d42e499274a1310"><!-- --></a><img id="comms_t_orchestration_item_states_231740__uuid-e4e563b4-8bfa-960c-18c1-c159381421d0-en.png__d42e499274a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_state_on_hold.png" alt="The On Hold Orchestration Item State"></div>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47134e40 ">
            <p> <strong class="uicontrol">On Hold</strong>: This item is waiting for input before it can move to the next state. For example, callouts are moved to this state if they're ready to run, but their associated system interface is in Offline mode.</p>
            <p style="margin-bottom:0;">Note: On Hold is the same color as Pending, but with an icon next to the state name.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Image and name of State" class="slds-cell-wrap" style="vertical-align:top;" headers="d47134e37 ">
            <div><a name="comms_t_orchestration_item_states_231740__uuid-bce54cc8-aacd-4dab-346d-a6bbbd0bc44a-en.png__d42e499284a1310"><!-- --></a><img id="comms_t_orchestration_item_states_231740__uuid-bce54cc8-aacd-4dab-346d-a6bbbd0bc44a-en.png__d42e499284a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_state_pending.png" alt="The Pending Orchestration Item State"></div>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47134e40 ">
            <p style="margin-bottom:0;"> <strong class="uicontrol">Pending</strong>: This item is waiting for prerequisites to finish before moving to the next state. Note: Pending is the same color as On Hold, but without an icon next to the state name.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Image and name of State" class="slds-cell-wrap" style="vertical-align:top;" headers="d47134e37 ">
            <div><a name="comms_t_orchestration_item_states_231740__uuid-22b5a8e7-99dd-dedf-63b2-ce23ada4fd8b-en.png__d42e499292a1310"><!-- --></a><img id="comms_t_orchestration_item_states_231740__uuid-22b5a8e7-99dd-dedf-63b2-ce23ada4fd8b-en.png__d42e499292a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_state_ready.png" alt="The Ready Orchestration Item State"></div>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47134e40 ">
            <p style="margin-bottom:0;"> <strong class="uicontrol">Ready</strong>: This item is ready to run, but hasn't started running yet. For example, it might be a manual task that no one has started working on yet. Note: Ready is the same color as Running, but without an icon next to the state name.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Image and name of State" class="slds-cell-wrap" style="vertical-align:top;" headers="d47134e37 ">
            <div><a name="comms_t_orchestration_item_states_231740__uuid-389fff88-3e67-652c-6556-9388c46344e1-en.png__d42e499301a1310"><!-- --></a><img id="comms_t_orchestration_item_states_231740__uuid-389fff88-3e67-652c-6556-9388c46344e1-en.png__d42e499301a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_state_running.png" alt="The Running Orchestration Item State"></div>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47134e40 ">
            <p style="margin-bottom:0;"> <strong class="uicontrol">Running</strong>: This item is running. Note: Running is the same color as Ready, but with an icon next to the state name.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Image and name of State" class="slds-cell-wrap" style="vertical-align:top;" headers="d47134e37 ">
            <div><a name="comms_t_orchestration_item_states_231740__uuid-a062f917-ad63-7a60-9744-cdafef04ee15-en.png__d42e499309a1310"><!-- --></a><img id="comms_t_orchestration_item_states_231740__uuid-a062f917-ad63-7a60-9744-cdafef04ee15-en.png__d42e499309a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_state_scheduled.png" alt="The Scheduled Orchestration Item State"></div>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47134e40 ">
            <p style="margin-bottom:0;"> <strong class="uicontrol">Scheduled</strong>: This item has been scheduled to be processed at a later date. It will not be processed until that date, even if all of its prerequisite tasks have completed.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Image and name of State" class="slds-cell-wrap" style="vertical-align:top;" headers="d47134e37 ">
            <div><a name="comms_t_orchestration_item_states_231740__uuid-69ba4e80-4dba-d4cf-f6ae-1b41be5c6a70-en.png__d42e499317a1310"><!-- --></a><img id="comms_t_orchestration_item_states_231740__uuid-69ba4e80-4dba-d4cf-f6ae-1b41be5c6a70-en.png__d42e499317a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_state_skipped.png" alt="The Skipped Orchestration Item State"></div>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47134e40 ">
            <p style="margin-bottom:0;"> <strong class="uicontrol">Skipped</strong>: This item has been skipped because of conditions that were set up in the orchestration plan definition. That is, the orchestration plan definition required that this item be skipped under certain circumstances, and those circumstances have come to pass.</p>
          </td>
        </tr>
      </tbody>
    </table>