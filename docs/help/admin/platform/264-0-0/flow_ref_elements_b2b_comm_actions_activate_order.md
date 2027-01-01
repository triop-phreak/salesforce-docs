---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 047b19c98f360fbb9c61404befb5c8c405116fe4cb9c62ad89542b7d9b34028f
title: Activate Order Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_b2b_comm_actions_activate_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_b2b_comm_actions_activate_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2c7b594d72fea420b2bc11dce9359ab83ba7be266528afe5e172f8650aeee72
description: In a B2B Commerce Checkout flow, activate a Salesforce standard draft order.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Activate Order Action

In a B2B Commerce Checkout flow, activate a Salesforce standard draft order.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. Select the **B2B Commerce** category, and search for **Activate Order**. To access this action from the API, use the name `activateOrderAction`.

Set Input Values:

Use values from earlier in the flow to set the inputs.

 
| Input Parameter | Description |
| --- | --- |
| **cartId** | The ID of the cart that transitions into a checkout. |
| **orderStatus** | A DynamicEnum with the OrderTypeEnum value. |

Store Output Values:

 
| Output Parameter | Description |
| --- | --- |
| **backgroundOperationId** | The ID of the background operation that processes the total price of all items in the cart. |

Error Conditions:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.513134851138354%">
          <col style="width:82.48686514886164%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d148948e169">Error Condition</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d148948e172">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Error Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d148948e169 ">Invalid CartId Input</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d148948e172 ">
              <p>The cart ID value isn’t accepted.</p>
              <p>Error Code: UNKNOWN_EXCEPTION</p>
              <p style="margin-bottom:0;">HTTP Status Code: 500</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d148948e169 ">User Can’t Invoke Action</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d148948e172 ">
              <p>The caller doesn’t have the appropriate permissions to call the action, including
                the MAD or B2B Commerce Integrator user perms.</p>
              <p>Error Code: BAD_REQUEST</p>
              <p style="margin-bottom:0;">HTTP Status Code: 400</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d148948e169 ">User Doesn’t Have Access to the Cart</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d148948e172 ">
              <p>The buyer doesn’t own the cart, doesn’t have read access to the cart, or the cart
                isn’t shared with the buyer.</p>
              <p>Error Code: BAD_REQUEST</p>
              <p style="margin-bottom:0;">HTTP Status Code: 400</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d148948e169 ">The Cart Isn’t in the Checkout State</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d148948e172 ">
              <p>The cart status isn’t in the Checkout state and can’t continue.</p>
              <p>Error Code: INVALID_OPERATION</p>
              <p style="margin-bottom:0;">HTTP Status Code: 403</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d148948e169 ">Integration Is Already in Progress</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d148948e172 ">
              <p>Only one integration can be processed at a time. This error indicates when an
                integration is already running.</p>
              <p>Error Code: ALREADY_IN_PROCESS</p>
              <p style="margin-bottom:0;">HTTP Status Code: 400</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d148948e169 ">Account Associated With the Cart Isn’t Valid or Accessible</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d148948e172 ">
              <p>The effective account listed isn’t valid.</p>
              <p>Error Code: INSUFFICIENT_ACCESS_OR_READONLY</p>
              <p style="margin-bottom:0;">HTTP Status Code: 500</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d148948e169 ">User Isn’t a Member of the Store</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d148948e172 ">
              <p>The user isn’t a member of the store.</p>
              <p>Error Code: INSUFFICIENT_ACCESS_OR_READONLY</p>
              <p style="margin-bottom:0;">HTTP Status Code: 500</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d148948e169 ">CartValidationOutput Object Has Errors</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d148948e172 ">
              <p>The CartValidationOutput object has errors that are related to the cart that need
                to be cleared before order activation.</p>
              <p>Error Code: INVALID_INPUT</p>
              <p style="margin-bottom:0;">HTTP Status Code: 403</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d148948e169 ">CheckoutSession Isn’t in the Activate State</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d148948e172 ">
              <p>Checkout Session state must be in the Activate state for the order activation to
                go forward.</p>
              <p>Error Code: INVALID_INPUT</p>
              <p style="margin-bottom:0;">HTTP Status Code: 403</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d148948e169 ">CheckoutSession Is in the Processing State</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d148948e172 ">
              <p>CheckoutSession can’t be in the Processing state. Processing indicates a
                separate integration is already running.</p>
              <p>Error Code: INVALID_INPUT</p>
              <p style="margin-bottom:0;">HTTP
                Status Code: 403</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d148948e169 ">Invalid Order Status Input</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d148948e172 ">
              <p>The Order status input that is passed to the API must be the
                <code>ACTIVATE</code> status code.
              </p>
              <p>Error Code: UNKNOWN_EXCEPTION</p>
              <p style="margin-bottom:0;">HTTP Status Code: 500</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d148948e169 ">OrderSummary Wasn’t Created</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d148948e172 ">
              <p>The OrderSummary wasn’t created due to an internal error.</p>
              <p>Error Code: UNKNOWN_EXCEPTION</p>
              <p style="margin-bottom:0;">HTTP Status Code: 403</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d148948e169 ">OrderSummary Already Exists</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d148948e172 ">
              <p>Another Apex trigger, Flow-based trigger, or other process has already created an
                OrderSummary for the order passed to the order activation.</p>
              <p>Error Code: UNKNOWN_EXCEPTION</p>
              <p style="margin-bottom:0;">HTTP Status Code: 500</p>
            </td>

          </tr>
        </tbody>
      </table>

Usage:

To use the B2B Commerce Activate Order action, these requirements apply.

- The user has the appropriate permissions to invoke the action.
- The effective account is valid.
- The buyer account is a member of the store.
- The buyer has edit access to the cart.
- An order in `Draft` status is generated from the cartToOrder action, and the **orderId** is in CartCheckoutSession.
- The cart status is `CartStatusEnum.CHECKOUT`.
- `Session.IsProcessing` isn’t set to `False`.
- `Session.NextState` is set to `activateOrder`.
- `Session.State` can’t be empty.
- **backgroundOperationId** can’t be `New` or `Running`.
- The order being activated can’t already be associated to an OrderSummary record.

When the Activate Order action runs, these API interactions occur.

- The order item is activated, making it read-only.
- The order summary is generated asynchronously.
- The CheckoutSession is archived.
- The cart is archived.

#### See Also

- [Add and Edit Elements](https://help.salesforce.com/s/articleView?id=platform.flow_build_elements.htm&release=264.0.0&type=5 "Use elements to define actions that the flow can run. When they’re on the canvas, connect them to create the order in which they run.")