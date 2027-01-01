---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 66f97c59132c0db0dd66fe9445a17fb1f0e259024e1e052b4115216eed448c97
title: ConnectApi.OrderSummaryAdjustmentAggregates
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_order_summary_adjustment_aggregates.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_order_summary_adjustment_aggregates.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 385c17df780f82b061699343c17d42d3b777b94c88bac2b873935c076086f561
description: Adjustment aggregates associated with an order summary.
---
# ConnectApi.OrderSummaryAdjustmentAggregates

Adjustment aggregates associated with an order summary.

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1123432e47">Property Name</th>

              <th class="featureTableHeader vertical-align-top " id="d1123432e50">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d1123432e53">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d1123432e56">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1123432e47" data-title="Property Name"><samp class="codeph apex_code">available</samp></td>

              <td class="entry" headers="d1123432e50" data-title="Type">Boolean</td>

              <td class="entry" headers="d1123432e53" data-title="Description"><span class="ph" id="available"><a name="available"><!-- --></a>Indicates if adjustment aggregate values are available
                  (<samp class="codeph nolang">true</samp>) or not (<samp class="codeph nolang">false</samp>).</span></td>

              <td class="entry" headers="d1123432e56" data-title="Available Version">55.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1123432e47" data-title="Property Name"><samp class="codeph apex_code">status</samp></td>

              <td class="entry" headers="d1123432e50" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#OrderSummaryAdjustmentAggregatesStatusEnum"><samp class="codeph nolang">ConnectApi.​OrderSummaryAdjustment​AggregatesStatus</samp></a></td>

              <td class="entry" headers="d1123432e53" data-title="Description">Order summary adjustment aggregate job status. Values are:<ul class="ul bulletList">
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

              <td class="entry" headers="d1123432e56" data-title="Available Version">55.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1123432e47" data-title="Property Name"><samp class="codeph apex_code">totalDelivery​PromotionDistAmount</samp></td>

              <td class="entry" headers="d1123432e50" data-title="Type">String</td>

              <td class="entry" headers="d1123432e53" data-title="Description"><span class="ph" id="totalDeliveryPromotionDistAmount"><a name="totalDeliveryPromotionDistAmount"><!-- --></a>Total distributed delivery promotion
                  amounts associated with an order summary.</span></td>

              <td class="entry" headers="d1123432e56" data-title="Available Version">55.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1123432e47" data-title="Property Name"><samp class="codeph apex_code">totalDelivery​PromotionLineAmount</samp></td>

              <td class="entry" headers="d1123432e50" data-title="Type">String</td>

              <td class="entry" headers="d1123432e53" data-title="Description"><span class="ph" id="totalDeliveryPromotionLineAmount"><a name="totalDeliveryPromotionLineAmount"><!-- --></a>Total delivery promotion line amounts
                  associated with an order summary.</span></td>

              <td class="entry" headers="d1123432e56" data-title="Available Version">55.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1123432e47" data-title="Property Name"><samp class="codeph apex_code">totalDelivery​Promotion​TotalAmount</samp></td>

              <td class="entry" headers="d1123432e50" data-title="Type">String</td>

              <td class="entry" headers="d1123432e53" data-title="Description"><span class="ph" id="totalDeliveryPromotionTotalAmount"><a name="totalDeliveryPromotionTotalAmount"><!-- --></a>Total delivery promotion amount
                  associated with an order summary.</span></td>

              <td class="entry" headers="d1123432e56" data-title="Available Version">55.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1123432e47" data-title="Property Name"><samp class="codeph apex_code">totalProduct​PromotionDistAmount</samp></td>

              <td class="entry" headers="d1123432e50" data-title="Type">String</td>

              <td class="entry" headers="d1123432e53" data-title="Description"><span class="ph" id="totalProductPromotionDistAmount"><a name="totalProductPromotionDistAmount"><!-- --></a>Total distributed product promotion
                  amounts associated with an order summary.</span></td>

              <td class="entry" headers="d1123432e56" data-title="Available Version">55.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1123432e47" data-title="Property Name"><samp class="codeph apex_code">totalProduct​PromotionLineAmount</samp></td>

              <td class="entry" headers="d1123432e50" data-title="Type">String</td>

              <td class="entry" headers="d1123432e53" data-title="Description"><span class="ph" id="totalProductPromotionLineAmount"><a name="totalProductPromotionLineAmount"><!-- --></a>Total product promotion line amount
                  associated with an order summary.</span></td>

              <td class="entry" headers="d1123432e56" data-title="Available Version">55.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1123432e47" data-title="Property Name"><samp class="codeph apex_code">totalProduct​Promotion​TotalAmount</samp></td>

              <td class="entry" headers="d1123432e50" data-title="Type">String</td>

              <td class="entry" headers="d1123432e53" data-title="Description"><span class="ph" id="totalProductPromotionTotalAmount"><a name="totalProductPromotionTotalAmount"><!-- --></a>Total product promotion amount
                  associated with an order summary.</span></td>

              <td class="entry" headers="d1123432e56" data-title="Available Version">55.0</td>

            </tr>

          </tbody>

        </table>