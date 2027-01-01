---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 90144b76c8d9bbd5758bb4b7e96ea58e28543ce7c7a4743c54d67ac40f623bdc
title: ConnectApi.OrderItemSummaryAdjustmentAggregates
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_order_item_summary_adjustment_aggregates.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_order_item_summary_adjustment_aggregates.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8312554717914e32479181e384edff46621168f5c97afbd4f088d39b00024612
description: Adjustment aggregates associated with an order item summary.
---
# ConnectApi.OrderItemSummaryAdjustmentAggregates

Adjustment aggregates associated with an order item summary.

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1114446e47">Property Name</th>

              <th class="featureTableHeader vertical-align-top " id="d1114446e50">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d1114446e53">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d1114446e56">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1114446e47" data-title="Property Name"><samp class="codeph apex_code">available</samp></td>

              <td class="entry" headers="d1114446e50" data-title="Type">Boolean</td>

              <td class="entry" headers="d1114446e53" data-title="Description"><span class="ph" id="available"><a name="available"><!-- --></a>Indicates whether adjustment aggregates are available
                  (<samp class="codeph nolang">true</samp>) or not (<samp class="codeph nolang">false</samp>).</span></td>

              <td class="entry" headers="d1114446e56" data-title="Available Version">55.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1114446e47" data-title="Property Name"><samp class="codeph apex_code">status</samp></td>

              <td class="entry" headers="d1114446e50" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#OrderSummaryAdjustmentAggregatesStatusEnum"><samp class="codeph nolang">ConnectApi.​OrderSummaryAdjustment​AggregatesStatus</samp></a></td>

              <td class="entry" headers="d1114446e53" data-title="Description">Order summary adjustment aggregate job status.
                <ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph apex_code">Failed</samp>—The adjustment aggregate data job for the order summary failed.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">InProgress</samp>—The adjustment aggregate data job for the order summary is in progress.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">NotInitiated</samp>—The adjustment aggregate data job for the order summary is not initiated.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">Submitted</samp>—The adjustment aggregate data job for the order summary is submitted.
                  </li>
                </ul>
              </td>

              <td class="entry" headers="d1114446e56" data-title="Available Version">55.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1114446e47" data-title="Property Name"><samp class="codeph apex_code">totalLine​PromotionAmount</samp></td>

              <td class="entry" headers="d1114446e50" data-title="Type">String</td>

              <td class="entry" headers="d1114446e53" data-title="Description"><span class="ph" id="totalLinePromotionAmount"><a name="totalLinePromotionAmount"><!-- --></a>Total of all line item promotions
                  applied to this specific product.</span></td>

              <td class="entry" headers="d1114446e56" data-title="Available Version">55.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1114446e47" data-title="Property Name"><samp class="codeph apex_code">totalPromotion​DistAmount</samp></td>

              <td class="entry" headers="d1114446e50" data-title="Type">String</td>

              <td class="entry" headers="d1114446e53" data-title="Description"><span class="ph" id="totalPromotionDistAmount"><a name="totalPromotionDistAmount"><!-- --></a>Total of all order level promotions
                  applied to this specific product.</span></td>

              <td class="entry" headers="d1114446e56" data-title="Available Version">55.0</td>

            </tr>

          </tbody>

        </table>