---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 5a7147bf523079aa89913b3aaa9d847d5622e878aa03adcde925f689b457f427
title: ConnectApi.ReturnOrderInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_return_order.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_return_order.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 364a650c47c99012e4efbe0c089106486c391259aa67e5ddae887fa243dd481f
description: Data for creating a ReturnOrder and ReturnOrderLineItems.
---
# ConnectApi.ReturnOrderInputRepresentation

Data for creating a ReturnOrder and ReturnOrderLineItems.

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d720661e47">Property</th>

              <th class="featureTableHeader vertical-align-top " id="d720661e50">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d720661e53">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d720661e56">Required or Optional</th>

              <th class="featureTableHeader vertical-align-top " id="d720661e59">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d720661e47 d720661e59" data-title="Property"><samp class="codeph apex_code">orderSummaryId</samp></td>

              <td class="entry" headers="d720661e50" data-title="Type">String</td>

              <td class="entry" headers="d720661e53" data-title="Description"><span class="ph" id="orderSummaryId"><a name="orderSummaryId"><!-- --></a>ID of the OrderSummary containing the items to be
                  returned. The OrderSummary’s OrderLifeCycleType must be Managed.</span></td>

              <td class="entry" headers="d720661e56" data-title="Required or Optional">Required</td>

              <td class="entry" headers="d720661e47 d720661e59" data-title="Property">50.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d720661e47 d720661e59" data-title="Property"><samp class="codeph apex_code">refundInstructionsHint</samp></td>

              <td class="entry" headers="d720661e50" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_refund_instructions_hint.htm#apex_connectapi_input_refund_instructions_hint" title="The payment credit sequence, credit types, and refund sequence that provide information for optimal refund processing."><samp class="codeph apex_code">ConnectApi.RefundInstructionsHintInputRepresentation</samp></a>&gt;
              </td>

              <td class="entry" headers="d720661e53" data-title="Description">The payment credit sequence, credit types, and refund sequence that provide
                information for optimal refund processing.</td>

              <td class="entry" headers="d720661e56" data-title="Required or Optional">Optional</td>

              <td class="entry" headers="d720661e47 d720661e59" data-title="Property">65.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d720661e47 d720661e59" data-title="Property"><samp class="codeph apex_code">returnOrder​LifeCycleType</samp></td>

              <td class="entry" headers="d720661e50" data-title="Type">String</td>

              <td class="entry" headers="d720661e53" data-title="Description">
                <span class="ph" id="returnOrderLifeCycleType"><a name="returnOrderLifeCycleType"><!-- --></a>The LifeCycleType of the ReturnOrder.
                  Possible values are:</span><a name="returnOrderLifeCycleTypeValues"><!-- --></a>
                <ul class="ul bulletList" id="returnOrderLifeCycleTypeValues">
                  <li class="li">Managed—Process the ReturnOrder using the APIs and actions. It can
                    generate change orders and affects financial fields and rollup
                    calculations.</li>

                  <li class="li">Unmanaged—The ReturnOrder is for tracking purposes only. It isn’t
                    involved in any financial calculations and doesn’t generate any change orders.
                    The system doesn’t prevent the creation of duplicate ReturnOrderLineItems in an
                    unmanaged ReturnOrder for the same OrderItem.</li>

                </ul>
              </td>

              <td class="entry" headers="d720661e56" data-title="Required or Optional">Required</td>

              <td class="entry" headers="d720661e47 d720661e59" data-title="Property">51.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d720661e47 d720661e59" data-title="Property"><samp class="codeph apex_code">returnOrderLineItems</samp></td>

              <td class="entry" headers="d720661e50" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_return_order_line_item.htm#apex_connectapi_input_return_order_line_item" title="Data for creating a ReturnOrderLineItem for an order item being returned, including data to create ReturnOrderLineItems representing any return fees associated with it."><samp class="codeph apex_code">ConnectApi.ReturnOrderLineItemInputRepresentation</samp></a>&gt;
              </td>

              <td class="entry" headers="d720661e53" data-title="Description"><span class="ph" id="returnOrderLineItems"><a name="returnOrderLineItems"><!-- --></a>List of data for creating
                  ReturnOrderLineItems.</span></td>

              <td class="entry" headers="d720661e56" data-title="Required or Optional">At least one element is required</td>

              <td class="entry" headers="d720661e47 d720661e59" data-title="Property">50.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d720661e47 d720661e59" data-title="Property"><samp class="codeph apex_code">status</samp></td>

              <td class="entry" headers="d720661e50" data-title="Type">String</td>

              <td class="entry" headers="d720661e53" data-title="Description"><span class="ph" id="status"><a name="status"><!-- --></a>Status to assign the ReturnOrder. This value must match an
                  entry in the ReturnOrder object’s Status picklist.</span></td>

              <td class="entry" headers="d720661e56" data-title="Required or Optional">Required</td>

              <td class="entry" headers="d720661e47 d720661e59" data-title="Property">51.0</td>

            </tr>

          </tbody>

        </table>

#### See Also

- [createReturnOrder(returnOrderInput)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ReturnOrder_static_methods.htm#apex_ConnectAPI_ReturnOrder_createReturnOrder_1 "Create a ReturnOrder and ReturnOrderLineItems for items belonging to an OrderSummary.")