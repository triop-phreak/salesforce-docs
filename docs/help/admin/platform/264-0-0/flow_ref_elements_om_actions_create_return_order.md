---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68ad29a515ca71bbd46e76e757fd2e40fab590f1a5d1919312f45c913ce2497e
title: Create Return Order Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_om_actions_create_return_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_create_return_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02adaa6fa4521c63127270f17b193402b21b2db1715fb9f6a26e7b2adfe897ba
description: In Salesforce Order Management, create a return order and return order items for order items belonging to an order summary. You can add return fees for any of the order items.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create Return Order Action

In Salesforce Order Management, create a return order and return order items for order items belonging to an order summary. You can add return fees for any of the order items.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature requires the Salesforce Order Management add-on. To purchase, contact your Salesforce account executive.</td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. Select the **Order Management** category, and search for **Create Return Order**.

Set Input Values

Use values from earlier in the flow to set the inputs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.006802721088434%">
          <col style="width:82.99319727891157%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84189e89">Input Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84189e92">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d84189e89 ">
              <strong class="uicontrol">Return Order Input</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d84189e92 ">
              <p>This input is an Apex-defined variable of class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_input_return_order.htm" target="_blank">ConnectApi.ReturnOrderInputRepresentation</a>.</p>
              <p>The variable has four
                fields:</p>
              <ul>
                <li><strong class="uicontrol">orderSummaryId</strong>—ID of the order summary containing the
                  items to be returned. The order summary’s order lifecycle type must be
                  Managed.</li>

                <li><strong class="uicontrol">returnOrderLifeCycleType</strong>—The LifeCycleType of the
                  return order. Possible values are:<ul>
                    <li><kbd>Managed</kbd>—Process the return order using the actions
                      and APIs. It can generate change orders and affects financial fields and
                      rollup calculations.</li>

                    <li><kbd>Unmanaged</kbd>—The return order is for tracking purposes
                      only. It isn’t involved in any financial calculations and doesn’t generate
                      any change orders. The system doesn’t prevent the creation of duplicate
                      return order line items in an unmanaged return order for the same order
                      item.</li>

                  </ul>
                </li>

                <li><strong class="uicontrol">returnOrderLineItems</strong>—A list of Apex-defined variables
                  of class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_input_return_order_line_item.htm" target="_blank">ConnectApi.ReturnOrderLineItemInputRepresentation</a>.
                  Each variable has these fields:<ul>
                    <li><strong class="uicontrol">canReduceShipping</strong>—Whether the associated shipping
                      charge can be refunded.</li>

                    <li><strong class="uicontrol">orderItemSummaryId</strong>—ID of the associated
                      OrderItemSummary. If the OrderItemSummary already has an associated
                      ReturnOrderLineItem, specify a different
                      <strong class="uicontrol">reasonForReturn</strong>. Duplicating the reason breaks the
                      financial calculations.
                    </li>

                    <li><strong class="uicontrol">quantityExpected</strong>—Quantity expected to be
                      returned.</li>

                    <li><strong class="uicontrol">quantityReceived</strong>—(Optional) Quantity already
                      physically returned. This value isn’t used by any standard features, but
                      it’s provided for use in customizations.</li>

                    <li><strong class="uicontrol">reasonForReturn</strong>—(Optional) Reason for the return.
                      The value must match an entry in the ReturnOrderLineItem object’s
                      ReasonForReturn picklist.</li>

                    <li><strong class="uicontrol">returnOrderLineItemFees</strong>—(Optional) A list of
                      Apex-defined variables of class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_input_return_order_line_item_fee.htm" target="_blank">ConnectApi.ReturnOrderLineItemFeeInputRepresentation</a>. Each
                      variable has these fields:<ul>
                        <li><strong class="uicontrol">amount</strong>—Value used to calculate the fee amount,
                          as described by the amountType. It must be a positive value.</li>

                        <li><strong class="uicontrol">amountType</strong>—Describes how the fee amount is
                          calculated. It can have one of these values:<a name="flow_ref_elements_om_actions_create_return_order__amountTypeValues"><!-- --></a>
                          <ul id="flow_ref_elements_om_actions_create_return_order__amountTypeValues">
                            <li><kbd>AmountWithTax</kbd>—<strong class="uicontrol">amount</strong>
                              is the fee amount, including tax.</li>

                            <li><kbd>AmountWithoutTax</kbd>—<strong class="uicontrol">amount</strong>
                              is the fee amount, not including tax. Tax is calculated on the value
                              and added.</li>

                            <li><kbd>Percentage</kbd>—<strong class="uicontrol">amount</strong> is
                              a percentage. The fee amount is <strong class="uicontrol">amount</strong>
                              divided by 100 and then multiplied by the
                              <strong class="uicontrol">TotalPrice</strong> and
                              <strong class="uicontrol">TotalTaxAmount</strong> of the associated
                              OrderItemSummary, prorated for the quantity being returned.
                            </li>

                            <li><kbd>PercentageGross</kbd>—<strong class="uicontrol">amount</strong>
                              is a percentage. The fee amount is <strong class="uicontrol">amount</strong>
                              divided by 100 and then multiplied by the
                              <strong class="uicontrol">TotalLineAmountWithTax</strong> of the associated
                              OrderItemSummary, prorated for the quantity being returned.
                            </li>

                          </ul>
                        </li>

                        <li><strong class="uicontrol">description</strong>—(Optional) Description of the
                          fee.</li>

                        <li><strong class="uicontrol">product2Id</strong>—ID of the product representing the
                          fee.</li>

                        <li><strong class="uicontrol">reason</strong>—Reason for the fee. The value must match
                          an entry in the ReturnOrderLineItem object’s
                          <strong class="uicontrol">ReasonForReturn</strong> picklist.
                        </li>

                      </ul>
                    </li>

                  </ul>
                </li>

                <li><strong class="uicontrol">status</strong>—Status to assign to the return order. The value
                  must match one of the picklist values on the Status field of the Return Order
                  object.</li>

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84189e293">Output Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84189e296">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d84189e293 ">
              <strong class="uicontrol">Return Order Output</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d84189e296 ">
              <p>This value is an Apex-defined variable of class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_output_return_order_output.htm" target="_blank">ConnectApi.ReturnOrderOutputRepresentation</a>.</p>
              <p style="margin-bottom:0;">The
                <strong class="uicontrol">returnOrderId</strong> field contains the ID of the created return
                order.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

Usage

To set up the Create Return Order Input:

- Use Assignment elements to set the **canReduceShipping**, **orderItemSummaryId**, **quantityExpected**, **quantityReceived**, and **reasonForReturn** field values on one or more **ConnectApi.ReturnOrderLineItemInputRepresentation** variables.
- If you want to add any return fees, use Assignment elements to set the **amount**, **amountType**, **description**, **product2Id**, and **reason** field values on one or more **ConnectApi.ReturnOrderLineItemFeeInputRepresentation** variables. The **product2Id** points to a fee product that you created.
- Use Assignment elements to add the **ConnectApi.ReturnOrderLineItemFeeInputRepresentation** variables to the **returnOrderLineItemFees** fields on the **ConnectApi.ReturnOrderLineItemInputRepresentation** variables representing the associated return order items.
- Use an Assignment element to add the **ConnectApi.ReturnOrderLineItemInputRepresentation** variables to the **returnOrderLineItems** field on a **ConnectApi.ReturnOrderInputRepresentation** variable.
- Use Assignment elements to set the **orderSummaryId**, **returnOrderLifeCycleType**, and **status** field values on the **ConnectApi.ReturnOrderInputRepresentation** variable.
- Use the **ConnectApi.ReturnOrderInputRepresentation** variable in the action input.

#### See Also

- [Return Order Items Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_return_return_order_items.htm&release=264.0.0&type=5 "In Salesforce Order Management, process one or more return order line items belonging to a return order. This action creates a change order record for the returned items and makes the processed return order line items read-only. You can include return order fees associated with the return order line items. If you do, a change order record is created for the return fees. If a processed return order line item has a remaining expected quantity, the action creates a separate return order line item representing that quantity.")
- [Add and Edit Elements](https://help.salesforce.com/s/articleView?id=platform.flow_build_elements.htm&release=264.0.0&type=5 "Use elements to define actions that the flow can run. When they’re on the canvas, connect them to create the order in which they run.")