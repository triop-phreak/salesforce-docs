---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01ea4ea56fe44bc2871f5be0c615223708a6a31ef5bbecefdbbb1c9a39a41d94
title: Return Order Items Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_om_actions_return_return_order_items.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_return_return_order_items.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 654bc201b43ed7cb9eb5ae2b5c8c1b05d721f6fd783ae63b5b43144268303ebb
description: In Salesforce Order Management, process one or more return order line items belonging to a return order. This action creates a change order record for the returned items and makes the processed return order line items read-only. You can include return order fees associated with the return order line items. If you do, a change order record is created for the return fees. If a processed return order line item has a remaining expected quantity, the action creates a separate return order line item representing that quantity.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Return Order Items Action

In Salesforce Order Management, process one or more return order line items belonging to a return order. This action creates a change order record for the returned items and makes the processed return order line items read-only. You can include return order fees associated with the return order line items. If you do, a change order record is created for the return fees. If a processed return order line item has a remaining expected quantity, the action creates a separate return order line item representing that quantity.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature requires the Salesforce Order Management add-on. To purchase, contact your Salesforce account executive.</td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. Select the **Order Management** category, and search for **Return Return Order Items**.

Set Input Values

Use values from earlier in the flow to set the inputs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.006802721088434%">
          <col style="width:82.99319727891157%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d310695e90">Input Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d310695e93">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d310695e90 ">
              <strong class="uicontrol">Return Order Id</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d310695e93 ">Reference to the return order that you want to process return order line items
              from.</td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d310695e90 ">
              <strong class="uicontrol">Return Items Input</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d310695e93 ">
              <p>This input is an Apex-defined variable of class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_input_return_items.htm" target="_blank">ConnectApi.ReturnItemsInputRepresentation</a>.
                It has three fields.</p>
              <p>The <strong class="uicontrol">returnOrderItemDeliveryCharges</strong> field
                is an optional list of Apex-defined variables of class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_input_return_order_item_delivery_charge.htm" target="_blank">ConnectApi.ReturnOrderItemDeliveryChargeInputRepresentation</a>. Each
                variable includes one field:</p>
              <ul>
                <li><strong class="uicontrol">returnOrderLineItemId</strong>—ID of a return order line item
                  representing a shipping charge to return.</li>
              </ul>
              <p>The <strong class="uicontrol">returnOrderItemFees</strong> field is an optional list of
                Apex-defined variables of class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_input_return_order_item_fee.htm" target="_blank">ConnectApi.ReturnOrderItemFeeInputRepresentation</a>. Each
                variable includes these fields:</p>
              <ul>
                <li><strong class="uicontrol">quantityReturned</strong>—The quantity of the ReturnOrderLineItem
                  to process. The amount of the fee to charge is determined by multiplying the
                  total fee amount by this value, divided by the quantityExpected. For example, if
                  the fee amount is $10 and the quantityExpected is 2, if the quantityReturned is
                  1, $5 is charged. This value normally equals the quantity returned of the
                  ReturnOrderLineItem for the returned item that the fee applies to. The value
                  must be greater than 0. If this value plus quantityToCancel is less than the
                  expected return quantity, the remaining quantity to be returned is added to a
                  new ReturnOrderLineItem.</li>
                <li><strong class="uicontrol">quantityToCancel</strong>—The quantity of the ReturnOrderLineItem
                  to remove. This value normally equals the quantity canceled of the
                  ReturnOrderLineItem for the returned item that the fee applies to. This value
                  can also be used to cancel a portion of the fee. The value must be 0 or greater.
                  If this value plus quantityReturned is less than the expected return quantity,
                  the remaining quantity to be returned is added to a new
                  ReturnOrderLineItem.</li>
                <li><strong class="uicontrol">returnOrderLineItemId</strong>—ID of a return order line item
                  representing a return fee to charge.</li>
              </ul>
              <p>The <strong class="uicontrol">returnOrderItems</strong> field is a list of Apex-defined
                variables of class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_input_return_order_item.htm" target="_blank">ConnectApi.ReturnOrderItemInputRepresentation</a>. Each of
                the variables includes these fields:</p>
              <ul>
                <li><strong class="uicontrol">quantityReceived</strong>—(Optional) The quantity of the return
                  order line item that has been received. The value must be zero or greater. This
                  value isn’t used by any standard features, but is provided for use in
                  customizations.</li>
                <li><strong class="uicontrol">quantityRejected</strong>—(Optional) The quantity of the return
                  order line item that has been rejected for return. The value must be zero or
                  greater. This value isn’t used by any standard features, but is provided for use
                  in customizations.</li>
                <li><strong class="uicontrol">quantityReturned</strong>—The quantity of the return order line
                  item that has been returned. The value must be greater than zero. If this value
                  plus quantityToCancel is less than the expected return quantity, then the
                  remaining quantity to be returned is added to a new return order line item.</li>
                <li><strong class="uicontrol">quantityToCancel</strong>—(Optional) The quantity of the return
                  order line item to remove because it’s not being returned. The value must be
                  zero or greater. If this value plus quantityReturned is less than the expected
                  return quantity, then the remaining quantity to be returned is added to a new
                  return order line item.</li>
                <li><strong class="uicontrol">reasonForRejection</strong>—(Optional) The reason why the rejected
                  quantity, if any, was rejected. This value isn’t used by any standard features,
                  but is provided for use in customizations.</li>
                <li><strong class="uicontrol">returnOrderLineItemId</strong>—The return order line item ID.</li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Store Output Values

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.513134851138354%">
          <col style="width:82.48686514886164%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d310695e217">Output Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d310695e220">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d310695e217 ">
              <strong class="uicontrol">Return Items Output</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d310695e220 ">
              <p>This output is an Apex-defined variable of class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_output_return_items_output.htm" target="_blank">ConnectApi.ReturnItemsOutputRepresentation</a>.
                It has three fields.</p>
              <p>The <strong class="uicontrol">changeOrderId</strong> field is the ID of the
                change order record created for the returned item and delivery charges. Use this
                change order to create a credit memo.</p>
              <p>The
                <strong class="uicontrol">feeChangeOrderId</strong> field is the ID of the change order record
                created for the return fees. Use this change order to create an invoice.
              </p>
              <p>The
                <strong class="uicontrol">returnLineItemSplits</strong> field is a list of Apex-defined
                variables of class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_output_return_order_item_split_line_output.htm" target="_blank">ConnectApi.ReturnOrderItemSplitLineOutputRepresentation</a>,
                which includes these fields.
              </p>
              <p>After a change order is created for a return
                order line item, the return order line item is read-only. If this action is used
                to return a partial quantity, it creates a new “split” return order line item to
                hold the remaining quantity to be returned. In that case, it returns the IDs of
                the original and split return order line items in an element of the
                <strong class="uicontrol">returnLineItemSplits</strong> output list property.
              </p>
              <ul>
                <li><strong class="uicontrol">newReturnOrderItemId</strong>—ID of the new return order line item
                  that holds the remaining return quantity.</li>
                <li><strong class="uicontrol">originalReturnOrderItemId</strong>—ID of the original return order
                  line item.</li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Usage

To set up the Return Return Order Items Input:

- Use Assignment elements to set the **quantityReceived**, **quantityRejected**, **quantityReturned**, **quantityToCancel**, **reasonForRejection**, and **returnOrderLineItemId** field values on one or more **ConnectApi.ReturnOrderItemInputRepresentation** variables.
- If you want to include a delivery charge, use Assignment elements to set the **returnOrderLineItemId** field value on one or more **ConnectApi.ReturnOrderItemDeliveryChargeInputRepresentation** variables.
- If you want to include a return fee, use Assignment elements to set the **quantityReturned**, **quantityToCancel**, and **returnOrderLineItemId** field values on one or more **ConnectApi.ReturnOrderItemFeeInputRepresentation** variables.
- Use an Assignment element to add the **ConnectApi.ReturnOrderItemInputRepresentation** variables to the **returnOrderItems** field on a **ConnectApi.ReturnItemsInputRepresentation** variable.
- Use an Assignment element to add the **ConnectApi.ReturnOrderItemDeliveryChargeInputRepresentation** variables to the **returnOrderItemDeliveryCharges** field on a **ConnectApi.ReturnItemsInputRepresentation** variable.
- Use an Assignment element to add the **ConnectApi.ReturnOrderItemFeeInputRepresentation** variables to the **returnOrderItemFees** field on a **ConnectApi.ReturnItemsInputRepresentation** variable.
- Use the **ConnectApi.ReturnItemsInputRepresentation** variable and the return order ID in the action input.

#### See Also

- [Create Return Order Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_create_return_order.htm&release=264.0.0&type=5 "In Salesforce Order Management, create a return order and return order items for order items belonging to an order summary. You can add return fees for any of the order items.")
- [Create Credit Memo Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_create_credit_memo.htm&release=264.0.0&type=5 "In Salesforce Order Management, create a credit memo to represent the refund for one or more change orders associated with an order summary.")
- [Create an Invoice from Change Orders Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_create_invoice_from_change_orders.htm&release=264.0.0&type=5 "In Salesforce Order Management, create an invoice to represent the charges for one or more change orders. Create invoices for change orders that increase order amounts, such as return fees. When you ensure the refund for a return, include the invoices for the associated return fees in the input.")
- [Ensure Refunds Async Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_ensure_refunds_async.htm&release=264.0.0&type=5 "In Salesforce Order Management, ensure refunds for a credit memo or excess funds by sending a request to a payment provider. This action inserts a background operation into an asynchronous job queue and returns the ID of that operation so you can track its status. Payment gateway responses appear in the payment gateway log and don’t affect the background operation status.")
- [Add and Edit Elements](https://help.salesforce.com/s/articleView?id=platform.flow_build_elements.htm&release=264.0.0&type=5 "Use elements to define actions that the flow can run. When they’re on the canvas, connect them to create the order in which they run.")