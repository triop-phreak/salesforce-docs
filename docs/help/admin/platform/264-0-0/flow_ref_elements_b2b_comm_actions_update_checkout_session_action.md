---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72253e6cc75c4ebdc96d95bfa4b52b9e40b8f718d60a757d493daf86245a6799
title: Update Checkout Session Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_b2b_comm_actions_update_checkout_session_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_b2b_comm_actions_update_checkout_session_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c8427b6b1293b281dd3548885205c89989a5a5014010b3fc64411860a166a96c
description: In a B2B Commerce Checkout flow, the Update Checkout Session action updates the checkout session state if the current state matches the expected state. This action provides consistency during checkout handling and guarantees that if two browsers attempt to update the state, one succeeds and the other fails validation.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Update Checkout Session Action

In a B2B Commerce Checkout flow, the Update Checkout Session action updates the checkout session state if the current state matches the expected state. This action provides consistency during checkout handling and guarantees that if two browsers attempt to update the state, one succeeds and the other fails validation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. Select the **B2B Commerce** category, and search for **Update Checkout Session Action**. To access this action from the API, use the name `updateCheckoutSessionAction`.

## Set Input Values

Use values from earlier in the flow to set the inputs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.006802721088434%">
          <col style="width:82.99319727891157%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d224538e79">Input Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d224538e81">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d224538e79 "><strong class="uicontrol">checkoutSessionId</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d224538e81 ">The ID of the checkout session.</td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d224538e79 "><strong class="uicontrol">nextState</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d224538e81 ">
              <p>The state the session moves to after it completes the tasks included in the current
                state.</p>
              <p style="margin-bottom:0;">This input is an Apex-defined variable of enum <code>CheckoutStateEnum</code>.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d224538e79 "><strong class="uicontrol">expCurrentState</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d224538e81 ">
              <p>The current state of the session.</p>
              <p style="margin-bottom:0;">This input is an Apex-defined variable of enum
                <code>CheckoutStateEnum</code>.
              </p>
            </td>
          </tr>
        </tbody>
      </table>

## Store Output Values

 
| Output Parameter | Description |
| --- | --- |
| **requestId** | The ID of the request that processes and then either creates or returns the Checkout Session. |

## Error Conditions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.513134851138354%">
          <col style="width:82.48686514886164%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d224538e173">Error Condition</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d224538e176">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Error Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d224538e173 ">Expected Validation Error</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d224538e176 ">
              <p>The current state of the checkout session, identified by <code>checkoutSessionId</code> parameter, doesn’t match the <code>expectedState</code> parameter, so the validation fails.</p>
              <p style="margin-bottom:0;">HTTP Status Code: 4XX</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d224538e173 ">Invalid Checkout Session ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d224538e176 ">
              <p>Invalid input for the Checkout Session ID.</p>
              <p>Error Code: UNKNOWN_EXCEPTION</p>
              <p style="margin-bottom:0;">HTTP Status Code: 403</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d224538e173 ">Invalid Session or Inadequate User Access</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d224538e176 ">
              <p>Either the session doesn’t exist or the user doesn’t have the required permissions.</p>
              <p>Error Code: INSUFFICIENT_ACCESS_OR_READONLY</p>
              <p style="margin-bottom:0;">HTTP Status Code: 400</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d224538e173 ">User Can’t Invoke Action</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d224538e176 ">
              <p>The caller doesn’t have the appropriate permissions to call the action, including the MAD
                or B2B Commerce Integrator user perms.</p>
              <p>Error Code: BAD_REQUEST</p>
              <p style="margin-bottom:0;">HTTP Status Code: 400</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d224538e173 ">Account Associated With Cart Is Invalid or Inaccessible</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d224538e176 ">
              <p>The effective account associated with the cart isn’t a valid account.</p>
              <p>Error Code: INSUFFICIENT_ACCESS_OR_READONLY</p>
              <p style="margin-bottom:0;">HTTP Status Code: 400</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d224538e173 ">User Isn’t a Member of the Store</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d224538e176 ">
              <p>The buyer user isn’t a member of the store.</p>
              <p>Error Code: INSUFFICIENT_ACCESS_OR_READONLY</p>
              <p style="margin-bottom:0;">HTTP Status Code: 400</p>
            </td>

          </tr>
        </tbody>
      </table>

## Usage

To use the B2B Commerce Update Checkout Session Action, these requirements apply.

- The user has the appropriate permissions to invoke the action.
- The effective account is valid.
- The buyer account is a member of the store.
- The cart status isn’t set to `Closed` or `Processing`.
- The **CartcheckoutSession.IsProcessing** field is `false`.

#### See Also

- [Add and Edit Elements](https://help.salesforce.com/s/articleView?id=platform.flow_build_elements.htm&release=264.0.0&type=5 "Use elements to define actions that the flow can run. When they’re on the canvas, connect them to create the order in which they run.")