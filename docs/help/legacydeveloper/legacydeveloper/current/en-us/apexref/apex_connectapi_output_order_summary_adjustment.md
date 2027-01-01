---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 60c46c4b31d99994150604b8e72b29586a020c5eb1210a8ca42b8f3d1d8bb58f
title: ConnectApi.OrderSummaryAdjustment
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_order_summary_adjustment.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_order_summary_adjustment.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 959e10d3a3236c6e733dadc873750646d8f5d1a064e9dcb0de6a977361e1c2b5
description: Adjustment associated with an order summary.
---
# ConnectApi.OrderSummaryAdjustment

Adjustment associated with an order summary.

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1122719e47">Property Name</th>

              <th class="featureTableHeader vertical-align-top " id="d1122719e50">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d1122719e53">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d1122719e56">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1122719e47" data-title="Property Name"><samp class="codeph apex_code">amount</samp></td>

              <td class="entry" headers="d1122719e50" data-title="Type">String</td>

              <td class="entry" headers="d1122719e53" data-title="Description"><span class="ph" id="amount"><a name="amount"><!-- --></a>Amount associated with the adjustment.</span></td>

              <td class="entry" headers="d1122719e56" data-title="Available Version">53.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1122719e47" data-title="Property Name"><samp class="codeph apex_code">basisReferenceDisplayName</samp></td>

              <td class="entry" headers="d1122719e50" data-title="Type">String</td>

              <td class="entry" headers="d1122719e53" data-title="Description"><span class="ph" id="basisReferenceDisplayName"><a name="basisReferenceDisplayName"><!-- --></a>Display name for secondary cause of the
                  adjustment (for example, Null or the CouponCode that’s associated with a
                  Coupon)</span></td>

              <td class="entry" headers="d1122719e56" data-title="Available Version">54.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1122719e47" data-title="Property Name"><samp class="codeph apex_code">currencyIsoCode</samp></td>

              <td class="entry" headers="d1122719e50" data-title="Type">String</td>

              <td class="entry" headers="d1122719e53" data-title="Description"><span class="ph" id="currencyIsoCode"><a name="currencyIsoCode"><!-- --></a>Three-letter ISO 4217 currency code associated with
                  the adjustment.</span></td>

              <td class="entry" headers="d1122719e56" data-title="Available Version">53.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1122719e47" data-title="Property Name"><samp class="codeph apex_code">displayName</samp></td>

              <td class="entry" headers="d1122719e50" data-title="Type">String</td>

              <td class="entry" headers="d1122719e53" data-title="Description"><span class="ph" id="displayName"><a name="displayName"><!-- --></a>Display name for the primary cause of the adjustment (for
                  example, Display name of the Promotion)</span></td>

              <td class="entry" headers="d1122719e56" data-title="Available Version">53.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1122719e47" data-title="Property Name"><samp class="codeph apex_code">targetType</samp></td>

              <td class="entry" headers="d1122719e50" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#OrderSummaryAdjustmentTargetTypeEnum"><samp class="codeph apex_code">ConnectApi.​OrderSummary​AdjustmentTarget​Type</samp></a></td>

              <td class="entry" headers="d1122719e53" data-title="Description">Type of price adjustment in promotions. Values are:<ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph apex_code">SplitLine</samp>—Price adjustment on an order item.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">Header</samp>—Price adjustment on the entire order.
                  </li>
                </ul>
              </td>

              <td class="entry" headers="d1122719e56" data-title="Available Version">56.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1122719e47" data-title="Property Name"><samp class="codeph apex_code">type</samp></td>

              <td class="entry" headers="d1122719e50" data-title="Type">String</td>

              <td class="entry" headers="d1122719e53" data-title="Description"><span class="ph" id="typeDescription"><a name="typeDescription"><!-- --></a>Type of adjustment (for example, Promotion,
                  Other).</span></td>

              <td class="entry" headers="d1122719e56" data-title="Available Version">53.0</td>

            </tr>

          </tbody>

        </table>

#### See Also

- [ConnectApi.OrderSummaryAdjustmentCollection](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_order_summary_adjustment_collection.htm "Collection of adjustments for an order summary.")
- [ConnectApi.OrderItemSummaryAdjustmentList](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_order_item_summary_adjustment_list.htm "Representation for list of adjustments for an Order Item Summary.")