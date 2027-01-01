---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85bcdf88ac997a722fa3821973e73635d463bc1e6511dda1f82c0f06ea9f1c74
title: Create Fulfillment Order Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_om_actions_create_fulfillment_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_create_fulfillment_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b118a9495cf3baa47677e76e049dec959265e4ce37e2d407d4ae1fb4442dd83
description: In Salesforce Order Management, create one or more fulfillment orders and fulfillment order products for an order delivery group summary, which defines a recipient and delivery method. You specify the order product summaries to fulfill and the fulfillment locations to handle them. If you specify multiple fulfillment locations, a fulfillment order is created for each one.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create Fulfillment Order Action

In Salesforce Order Management, create one or more fulfillment orders and fulfillment order products for an order delivery group summary, which defines a recipient and delivery method. You specify the order product summaries to fulfill and the fulfillment locations to handle them. If you specify multiple fulfillment locations, a fulfillment order is created for each one.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature requires the Salesforce Order Management add-on. To purchase, contact your Salesforce account executive.</td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. Select the **Order Management** category, and search for **Create Fulfillment Order**.

Set Input Values

Use values from earlier in the flow to set the inputs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.006802721088434%">
          <col style="width:82.99319727891157%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d136560e89">Input Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d136560e92">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d136560e89 ">
              <strong class="uicontrol">Fulfillment Order Input</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136560e92 ">
              <p>This input is an Apex-defined variable of class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_input_fulfillment_order.htm" target="_blank">ConnectApi.FulfillmentOrderInputRepresentation</a>.</p>
              <p>The variable has three
                fields:</p>
              <ul>
                <li><strong class="uicontrol">fulfillmentGroups</strong> — A list of Apex-defined variables of
                  class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_input_fulfillment_order.htm" target="_blank">ConnectApi.FulfillmentGroupInputRepresentation</a>. A
                  fulfillment order is created for each fulfillment group. A group represents a
                  set of order product summaries to fulfill from a single location, using the same
                  fulfillment type. Each fulfillment group variable has these fields:<ul>
                    <li><strong class="uicontrol">fulfilledFromLocationId</strong> — Reference to the
                      fulfillment location.</li>

                    <li><strong class="uicontrol">fulfillmentType</strong> — The fulfillment type. Specify one
                      of the values that you defined for the <strong class="uicontrol">Type</strong> field
                      picklist on the Fulfillment Order object.</li>

                    <li><strong class="uicontrol">orderItemSummaries</strong> — A list of Apex-defined
                      variables of class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_input_order_item_summary.htm" target="_blank">ConnectApi.OrderItemSummaryInputRepresentation</a>.
                      Each variable has these fields:<ul>
                        <li><strong class="uicontrol">orderItemSummaryId</strong> — Reference to an order
                          product summary.</li>

                        <li><strong class="uicontrol">quantity</strong> — The quantity of the order product
                          summary to allocate to the fulfillment order.</li>

                      </ul>
                    </li>

                    <li><strong class="uicontrol">referenceId</strong> — Reference to the fulfillment group
                      input. This action doesn’t use this value.</li>

                  </ul>
                </li>

                <li><strong class="uicontrol">orderDeliveryGroupSummaryId</strong> — Reference to the order
                  delivery group summary associated with the order product summaries.</li>

                <li><strong class="uicontrol">orderSummaryId</strong> — Reference to the order summary
                  associated with the order product summaries.</li>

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d136560e198">Output Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d136560e201">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d136560e198 ">
              <strong class="uicontrol">Fulfillment Order Output</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136560e201 ">
              <p>This value is an Apex-defined variable of class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_output_fulfillment_order_output.htm" target="_blank">ConnectApi.FulfillmentOrderOutputRepresentation</a>.</p>
              <p style="margin-bottom:0;">The
                <strong class="uicontrol">fulfillmentOrderIds</strong> field is a list of IDs of the created
                fulfillment orders.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

To set up the Fulfillment Order Input:

1. Use Assignment elements to set the **orderItemSummaryId** and **quantity** field values on one or more **ConnectApi.OrderItemSummaryInputRepresentation** variables for each fulfillment group.
2. Use Assignment elements to add the **ConnectApi.OrderItemSummaryInputRepresentation** variables to the **orderItemSummaries** fields on one or more **ConnectApi.FulfillmentGroupInputRepresentation** variables, one for each fulfillment group.
3. Use Assignment elements to set the **fulfilledFromLocationId** and **fulfillmentType** field values on the fulfillment group variables.
4. Use Assignment elements to add the fulfillment group variables to the **fulfillmentGroups** field on a **ConnectApi.FulfillmentOrderInputRepresentation** variable.
5. Use Assignment elements to set the **orderDeliveryGroupSummaryId** and **orderSummaryId** field values on the **ConnectApi.FulfillmentOrderInputRepresentation** variable.
6. Use the **ConnectApi.FulfillmentOrderInputRepresentation** variable in the action input.

#### See Also

- [Add and Edit Elements](https://help.salesforce.com/s/articleView?id=platform.flow_build_elements.htm&release=264.0.0&type=5 "Use elements to define actions that the flow can run. When they’re on the canvas, connect them to create the order in which they run.")