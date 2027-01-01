---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 3fc060ca448f38fd3510b2e923a113f2dcc8613fcc726950da42856f41696909
title: ConnectApi.PromotionCartDeliveryMethodAdjustment
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_cart_delivery_method_adjustment_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cart_delivery_method_adjustment_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 12d2695a7cda30f1c50d3361cf6932bc150cbfc3adc03e9cd703c68f61480ec5
description: Adjustment for a cart delivery method in a promotion.
---
# ConnectApi.PromotionCartDeliveryMethodAdjustment

Adjustment for a cart delivery method in a promotion.

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d837600e46">Property Name</th>

              <th class="featureTableHeader vertical-align-top " id="d837600e49">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d837600e52">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d837600e55">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d837600e46" data-title="Property Name"><samp class="codeph apex_code">adjustmentType</samp></td>

              <td class="entry" headers="d837600e49" data-title="Type">String</td>

              <td class="entry" headers="d837600e52" data-title="Description">Type of price adjustment. Valid values are:<ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph apex_code">AdjustmentAmount</samp>—The adjustment is a fixed amount.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">AdjustmentPercentage</samp>—The adjustment is a percentage.
                  </li>
                </ul>
              </td>

              <td class="entry" headers="d837600e55" data-title="Available Version">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d837600e46" data-title="Property Name"><samp class="codeph apex_code">adjustmentValue</samp></td>

              <td class="entry" headers="d837600e49" data-title="Type">String</td>

              <td class="entry" headers="d837600e52" data-title="Description">Price value of the adjustment.</td>

              <td class="entry" headers="d837600e55" data-title="Available Version">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d837600e46" data-title="Property Name"><samp class="codeph apex_code">baseAmount</samp></td>

              <td class="entry" headers="d837600e49" data-title="Type">String</td>

              <td class="entry" headers="d837600e52" data-title="Description">Price value of the adjustment.</td>

              <td class="entry" headers="d837600e55" data-title="Available Version">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d837600e46" data-title="Property Name"><samp class="codeph apex_code">priceAdjustment​CauseId</samp></td>

              <td class="entry" headers="d837600e49" data-title="Type">String</td>

              <td class="entry" headers="d837600e52" data-title="Description">ID of the related promotion.</td>

              <td class="entry" headers="d837600e55" data-title="Available Version">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d837600e46" data-title="Property Name"><samp class="codeph apex_code">priority</samp></td>

              <td class="entry" headers="d837600e49" data-title="Type">Integer</td>

              <td class="entry" headers="d837600e52" data-title="Description">Where in the sequence of adjustments this adjustment was applied.</td>

              <td class="entry" headers="d837600e55" data-title="Available Version">60.0</td>

            </tr>

          </tbody>

        </table>