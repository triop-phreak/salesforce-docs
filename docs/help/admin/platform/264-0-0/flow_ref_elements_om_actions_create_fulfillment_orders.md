---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3737ec76bd4d9e693194cb79a09604458a46006c050d3b3a593a82e3b10a39f3
title: Create Fulfillment Orders Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_om_actions_create_fulfillment_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_create_fulfillment_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 182f80c64c578319543435b045feaf7720ddd54e14f5f124ae9e422dd78d4bf8
description: In Salesforce Order Management, create fulfillment orders and fulfillment order products for multiple order delivery group summaries, each of which defines a recipient and delivery method. You specify the order product summaries to fulfill and the fulfillment locations to handle them. If you specify multiple fulfillment locations for one order delivery group summary, a fulfillment order is created for each one.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create Fulfillment Orders Action

In Salesforce Order Management, create fulfillment orders and fulfillment order products for multiple order delivery group summaries, each of which defines a recipient and delivery method. You specify the order product summaries to fulfill and the fulfillment locations to handle them. If you specify multiple fulfillment locations for one order delivery group summary, a fulfillment order is created for each one.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature requires the Salesforce Order Management add-on. To purchase, contact your Salesforce account executive.</td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. Select the **Order Management** category, and search for **Create Fulfillment Orders**.

Set Input Values

Use values from earlier in the flow to set the inputs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.006802721088434%">
          <col style="width:82.99319727891157%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d319446e89">Input Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d319446e92">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d319446e89 ">
              <strong class="uicontrol">Fulfillment Orders Input</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d319446e92 ">
              <p>This input is an Apex-defined variable of class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_input_multiple_fulfillment_order.htm" target="_blank">ConnectApi.MultipleFulfillmentOrderInputRepresentation</a>.</p>
              <p>The variable has
                one field: <strong class="uicontrol">fulfillmentOrders</strong>. This field is a list of
                Apex-defined variables of class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_input_fulfillment_order.htm" target="_blank">ConnectApi.FulfillmentOrderInputRepresentation</a>. Each
                variable has three fields:</p>
              <ul>
                <li><strong class="uicontrol">fulfillmentGroups</strong> — A list of Apex-defined variables of
                  class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_input_fulfillment_order.htm" target="_blank">ConnectApi.FulfillmentGroupInputRepresentation</a>. A
                  fulfillment order is created for each fulfillment group. A group represents a
                  set of order product summaries to fulfill from a single location using the same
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
                      input. Use this value to troubleshoot a failure.</li>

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d319446e205">Output Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d319446e208">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d319446e205 ">
              <strong class="uicontrol">Fulfillment Orders Output</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d319446e208 ">
              <p>This value is an Apex-defined variable of class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_output_multiple_fulfillment_order_output.htm" target="_blank">ConnectApi.MultipleFulfillmentOrderOutputRepresentation</a>.</p>
              <p>The variable
                has one field: <strong class="uicontrol">fulfillmentOrders</strong>. This field is a list of
                Apex-defined variables of class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_output_fulfillment_group_output.htm" target="_blank">ConnectApi.FulfillmentGroupOutputRepresentation</a>. Each
                variable has these fields:</p>
              <ul>
                <li><strong class="uicontrol">fulfilledFromLocationId</strong> — Reference to the fulfillment
                  location. This value is included so that you can resubmit the creation if it
                  fails.</li>

                <li><strong class="uicontrol">fulfillmentOrderId</strong> — Reference to the created
                  fulfillment order.</li>

                <li><strong class="uicontrol">fulfillmentType</strong> — The fulfillment type. This value is
                  included if the creation failed, so you can resubmit it.</li>

                <li><strong class="uicontrol">orderDeliveryGroupSummaryId</strong> — Reference to the order
                  delivery group summary associated with the order product summaries. This value
                  is included if the creation failed, so you can resubmit it.</li>

                <li><strong class="uicontrol">orderItemSummaries</strong> — A list of Apex-defined variables
                  of class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_input_order_item_summary.htm" target="_blank">ConnectApi.OrderItemSummaryInputRepresentation</a>. This
                  value is included if the creation failed, so you can resubmit it. Each variable
                  has these fields:<ul>
                    <li><strong class="uicontrol">orderItemSummaryId</strong> — Reference to an order product
                      summary.</li>

                    <li><strong class="uicontrol">quantity</strong> — The quantity of the order product
                      summary to allocate to the fulfillment order.</li>

                  </ul>
                </li>

                <li><strong class="uicontrol">orderSummaryId</strong> — Reference to the order summary
                  associated with the order product summaries. This value is included if the
                  creation failed, so you can resubmit it.</li>

                <li><strong class="uicontrol">referenceId</strong> — Reference to the fulfillment group input.
                  Use this value to troubleshoot a failure.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

To set up the Fulfillment Orders Input:

1. For each order delivery group:
    1. Use Assignment elements to set the **orderItemSummaryId** and **quantity** field values on one or more **ConnectApi.OrderItemSummaryInputRepresentation** variables.
    2. Use Assignment elements to add the **ConnectApi.OrderItemSummaryInputRepresentation** variables to the **orderItemSummaries** fields on one or more **ConnectApi.FulfillmentGroupInputRepresentation** variables, one for each fulfillment group.
    3. Use Assignment elements to set the **fulfilledFromLocationId**, **fulfillmentType**, and **referenceId** field values on the **ConnectApi.FulfillmentGroupInputRepresentation** variables.
    4. Use Assignment elements to add the **ConnectApi.FulfillmentGroupInputRepresentation** variables to the **fulfillmentGroups** field on a **ConnectApi.FulfillmentOrderInputRepresentation** variable.
    5. Use Assignment elements to set the **orderDeliveryGroupSummaryId** and **orderSummaryId** field values on the **ConnectApi.FulfillmentOrderInputRepresentation** variable.
2. Use Assignment elements to add the **ConnectApi.FulfillmentOrderInputRepresentation** variables to the **fulfillmentOrders** field on a **ConnectApi.MultipleFulfillmentOrderInputRepresentation** variable.
3. Use the **ConnectApi.MultipleFulfillmentOrderInputRepresentation** variable in the action input.

#### See Also

- [Add and Edit Elements](https://help.salesforce.com/s/articleView?id=platform.flow_build_elements.htm&release=264.0.0&type=5 "Use elements to define actions that the flow can run. When they’re on the canvas, connect them to create the order in which they run.")