---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c6a0c2d68ee27515fbefe85764a825164e22e561836eec56a00e6022f08a934
title: Cancel Cart Async Operation Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_b2b_comm_actions_cancel_cart_async_operation.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_b2b_comm_actions_cancel_cart_async_operation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9eadb441f786f11319bb3c4aad78389c78e6ed4ace591d040b6d4d368b1d3f2a
description: In a B2B Commerce Checkout flow, cancel the current checkout so the user can return to an unlocked cart. This operation automatically runs when cart changes are invoked, such as add to cart.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Cancel Cart Async Operation Action

In a B2B Commerce Checkout flow, cancel the current checkout so the user can return to an unlocked cart. This operation automatically runs when cart changes are invoked, such as add to cart.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. Select the **B2B Commerce** category, and search for **Cancel Cart Async Operation**. To access this action from the API, use the name `cancelCartAsyncOperation`.

Set Input Values:

Use values from earlier in the flow to set the inputs.

 
| Input Parameter | Description |
| --- | --- |
| **cartId** | The ID of the cart that transitions into a checkout. |

Error Conditions:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.513134851138354%">
          <col style="width:82.48686514886164%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69793e119">Error Condition</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69793e122">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Error Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d69793e119 ">Cancel a Closed Cart</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69793e122 ">
              <p>A cart can’t be canceled after it’s closed.</p>
              <p>Error Code: INVALID_OPERATION</p>
              <p style="margin-bottom:0;">HTTP Status Code: 403</p>
            </td>

          </tr>
        </tbody>
      </table>

Usage:

To use the B2B Commerce Cancel Cart Async Operation, these requirements apply.

- The user has the appropriate permissions to invoke the action.
- The effective account is valid.
- The buyer account is a member of the store.
- The cart status can’t be `Closed`.
- There’s an active CartCheckoutSession associated with the cart.
- There’s a valid **BackgroundOperationId**.

When the Cancel Cart Async Operation runs, these API interactions occur.

- The background operation is marked as canceled.
- The cart transitions to the Active state, unlocking the cart for more updates.
- If it exists, the CartCheckoutSession object is archived.

#### See Also

- [Add and Edit Elements](https://help.salesforce.com/s/articleView?id=platform.flow_build_elements.htm&release=264.0.0&type=5 "Use elements to define actions that the flow can run. When they’re on the canvas, connect them to create the order in which they run.")