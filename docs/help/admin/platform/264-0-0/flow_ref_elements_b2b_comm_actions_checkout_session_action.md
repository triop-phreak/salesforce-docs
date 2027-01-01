---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fbf9ca8e676a3d3220ca690e53a6800d1b2505fe0d7d9c5ccf4abaf6239deaf9
title: Checkout Session Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_b2b_comm_actions_checkout_session_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_b2b_comm_actions_checkout_session_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7ca575d5c79b8a066cd935e2d689dacee2907915002ded8ecb90eb0d0bc9b4d
description: In a B2B Commerce Checkout flow, get or create a checkout session, and return the ID of the session to the caller.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Checkout Session Action

In a B2B Commerce Checkout flow, get or create a checkout session, and return the ID of the session to the caller.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. Select the **B2B Commerce** category, and search for **Checkout Session Action**. To access this action from the API, use the name `checkoutSessionAction`.

Set Input Values:

Use values from earlier in the flow to set the inputs.

 
| Input Parameter | Description |
| --- | --- |
| **cartId** | The ID of the cart that transitions into a checkout. |

Store Output Values:

 
| Output Parameter | Description |
| --- | --- |
| **requestId** | The ID of the request that processes and then either creates or returns the Checkout Session. |

Error Conditions:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.513134851138354%">
          <col style="width:82.48686514886164%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d154965e157">Error Condition</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d154965e160">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Error Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d154965e157 ">Invalid CartId Input</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d154965e160 ">
              <p>The cart ID value isn’t accepted.</p>
              <p>Error Code: UNKNOWN_EXCEPTION</p>
              <p style="margin-bottom:0;">HTTP Status Code: 500</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d154965e157 ">User Can’t Invoke Action</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d154965e160 ">
              <p>The caller doesn’t have the appropriate permissions to call the action, including
                the MAD or B2B Commerce Integrator user perms.</p>
              <p>Error Code: BAD_REQUEST</p>
              <p style="margin-bottom:0;">HTTP Status Code: 400</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d154965e157 ">User Doesn’t Have Access to the Effective Account</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d154965e160 ">
              <p>The user doesn’t have access to the effective account either because it isn’t a
                buyer account or they don’t have permission to buy for the account.</p>
              <p>Error Code: BAD_REQUEST</p>
              <p style="margin-bottom:0;">HTTP Status Code: 400</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d154965e157 ">User Account Isn’t Associated With the Store</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d154965e160 ">
              <p>The current logged-in buyer account isn’t associated with the store and therefore
                isn’t a store member.</p>
              <p>Error Code: BAD_REQUEST</p>
              <p style="margin-bottom:0;">HTTP Status Code: 400</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d154965e157 ">Cart Is Already in Progress</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d154965e160 ">
              <p>The requested cart is already being processed.</p>
              <p>Error Code: BAD_REQUEST</p>
              <p style="margin-bottom:0;">HTTP Status Code: 400</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d154965e157 ">The Session Wasn’t Created</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d154965e160 ">
              <p>The session wasn’t created due to an internal service error.</p>
              <p>Error Code: UNKNOWN_EXCEPTION</p>
              <p style="margin-bottom:0;">HTTP Status Code: 500</p>
            </td>

          </tr>
        </tbody>
      </table>

Usage:

To use the B2B Commerce Checkout Session Action, these requirements apply.

- The user has the appropriate permissions to invoke the action.
- The effective account is valid.
- The buyer account is a member of the store.
- The cart status is set to `Active` or `Checkout`.
- The cart must not have any current, active session.

When the Checkout Session Action runs, these API interactions occur.

- The cart transitions to the Checkout state, preventing more updates to the cart.
- If it doesn’t exist already, the CartCheckoutSession object is created.
- All errors that are mapped to the input **cartId**, on the [CartValidationOutput](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_cartvalidationoutput.htm) object, are cleared.

#### See Also

- [Add and Edit Elements](https://help.salesforce.com/s/articleView?id=platform.flow_build_elements.htm&release=264.0.0&type=5 "Use elements to define actions that the flow can run. When they’re on the canvas, connect them to create the order in which they run.")