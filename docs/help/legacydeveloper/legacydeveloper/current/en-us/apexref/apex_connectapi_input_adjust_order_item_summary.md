---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: abfbf8e84bf65fd1251faa2c6a51a3c27e7219e2e8d461380cb20e5b01bfe0b5
title: ConnectApi.AdjustOrderItemSummaryInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_adjust_order_item_summary.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_adjust_order_item_summary.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: a5195f5ccaac5c54d21ed7d574c2e001ae63fc6aeb0200b53efd09ebc9391f50
description: Price adjustments to order item summaries that together make up a price adjustment to an order, with options for adjusting items in the process of being fulfilled.
---
# ConnectApi.AdjustOrderItemSummaryInputRepresentation

Price adjustments to order item summaries that together make up a price adjustment to an order, with options for adjusting items in the process of being fulfilled.

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d549936e47">Property</th>

              <th class="featureTableHeader vertical-align-top " id="d549936e50">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d549936e53">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d549936e56">Required or Optional</th>

              <th class="featureTableHeader vertical-align-top " id="d549936e59">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d549936e47 d549936e59" data-title="Property"><samp class="codeph apex_code">adjustItems</samp></td>

              <td class="entry" headers="d549936e50" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<samp class="codeph apex_code"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_adjust_item.htm" title="A price adjustment to an OrderItemSummary. It only supports discounts, not increases.">ConnectApi.​AdjustItemInput​Representation</a></samp>&gt;
              </td>

              <td class="entry" headers="d549936e53" data-title="Description"><span class="ph" id="adjustitems"><a name="adjustitems"><!-- --></a>List of price adjustments to order item
                  summaries.</span></td>

              <td class="entry" headers="d549936e56" data-title="Required or Optional">Required</td>

              <td class="entry" headers="d549936e47 d549936e59" data-title="Property">49.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d549936e47 d549936e59" data-title="Property"><samp class="codeph apex_code">allocatedItems​ChangeOrderType</samp></td>

              <td class="entry" headers="d549936e50" data-title="Type">String</td>

              <td class="entry" headers="d549936e53" data-title="Description">
                <span class="ph" id="allocatedItemsChangeOrderType"><a name="allocatedItemsChangeOrderType"><!-- --></a>Process to use for order item summary
                  quantities that are currently being fulfilled, defined as <samp class="codeph nolang">QuantityAllocated</samp> - <samp class="codeph nolang">QuantityFulfilled</samp>. Values are:</span><a name="allocatedItemsChangeOrderType_vals"><!-- --></a>
                <ul class="ul bulletList" id="allocatedItemsChangeOrderType_vals">
                  <li class="li">
                    <samp class="codeph apex_code">Disallowed</samp>—When distributing the
                    adjustment, ignore any quantities being fulfilled. If an order item summary’s
                    entire quantity is being fulfilled, return an error. This is the default
                    value.
                  </li>

                  <li class="li">
                    <samp class="codeph apex_code">InFulfillment</samp>—When distributing the
                    adjustment, include quantities being fulfilled. Create a separate change order
                    for the adjustments made to those quantities.
                  </li>

                  <li class="li">
                    <samp class="codeph apex_code">PreFulfillment</samp>—When distributing the
                    adjustment, include quantities being fulfilled. Include the adjustments made to
                    those quantities in the change order for pre-fulfillment quantity
                    adjustments.
                  </li>

                </ul>
              </td>

              <td class="entry" headers="d549936e56" data-title="Required or Optional">Optional</td>

              <td class="entry" headers="d549936e47 d549936e59" data-title="Property">55.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d549936e47 d549936e59" data-title="Property">individualLineItemTaxAdjustments</td>

              <td class="entry" headers="d549936e50" data-title="Type">Boolean</td>

              <td class="entry" headers="d549936e53" data-title="Description"><span class="ph" id="individualLineItemTaxAdjustments"><a name="individualLineItemTaxAdjustments"><!-- --></a>Specifies whether to create multiple
                  lines for each tax adjustment or one line with all tax adjustments. The default
                  value is false.</span></td>

              <td class="entry" headers="d549936e56" data-title="Required or Optional">Optional</td>

              <td class="entry" headers="d549936e47 d549936e59" data-title="Property">59.0</td>

            </tr>

          </tbody>

        </table>