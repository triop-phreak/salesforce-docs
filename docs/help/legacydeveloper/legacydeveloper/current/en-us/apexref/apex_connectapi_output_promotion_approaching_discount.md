---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: e2c35f80b734cc7803336e94bc06ad66c4d123755f6f14a69aacfd31cc66433b
title: ConnectApi.PromotionApproachingDiscount
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_promotion_approaching_discount.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_promotion_approaching_discount.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: c79c77d8e5438ae2645967d1887101f77d406eadc0ff860a0a4da296814775e1
description: Qualifier for a promotion with an approaching discount.
---
# ConnectApi.PromotionApproachingDiscount

Qualifier for a promotion with an approaching discount.

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1177881e47">Property</th>

              <th class="featureTableHeader vertical-align-top " id="d1177881e50">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d1177881e53">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d1177881e56">Required or Optional</th>

              <th class="featureTableHeader vertical-align-top " id="d1177881e59">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1177881e47 d1177881e59" data-title="Property"><samp class="codeph nolang">promotionId</samp></td>

              <td class="entry" headers="d1177881e50" data-title="Type">String</td>

              <td class="entry" headers="d1177881e53" data-title="Description"><span class="ph" id="promotionId"><a name="promotionId"><!-- --></a>ID of the promotion with an approaching
                  discount.</span></td>

              <td class="entry" headers="d1177881e56" data-title="Required or Optional">Required</td>

              <td class="entry" headers="d1177881e47 d1177881e59" data-title="Property">64.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1177881e47 d1177881e59" data-title="Property"><samp class="codeph nolang">qualifyingAmount</samp></td>

              <td class="entry" headers="d1177881e50" data-title="Type">String</td>

              <td class="entry" headers="d1177881e53" data-title="Description"><span class="ph" id="qualifyingAmount"><a name="qualifyingAmount"><!-- --></a>Qualifying amount when promotion is
                  applied.</span></td>

              <td class="entry" headers="d1177881e56" data-title="Required or Optional">Required</td>

              <td class="entry" headers="d1177881e47 d1177881e59" data-title="Property">64.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1177881e47 d1177881e59" data-title="Property"><samp class="codeph nolang">qualifying​ProductTotal</samp></td>

              <td class="entry" headers="d1177881e50" data-title="Type">String</td>

              <td class="entry" headers="d1177881e53" data-title="Description"><span class="ph" id="qualifyingProductTotal"><a name="qualifyingProductTotal"><!-- --></a>Qualifying product
                  total.</span></td>

              <td class="entry" headers="d1177881e56" data-title="Required or Optional">Required</td>

              <td class="entry" headers="d1177881e47 d1177881e59" data-title="Property">64.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1177881e47 d1177881e59" data-title="Property"><samp class="codeph apex_code">targetType</samp></td>

              <td class="entry" headers="d1177881e50" data-title="Type"><samp class="codeph apex_code">ConnectApi.TargetType</samp></td>

              <td class="entry" headers="d1177881e53" data-title="Description">Target type of a promotion discount.<ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph apex_code">Shipping</samp>—Promotion discounts shipping
                    amount.
                  </li>

                  <li class="li">
                    <samp class="codeph apex_code">Transaction</samp>—Promotion discounts total
                    transaction amount.
                  </li>

                </ul>
              </td>

              <td class="entry" headers="d1177881e56" data-title="Required or Optional">Required</td>

              <td class="entry" headers="d1177881e47 d1177881e59" data-title="Property">64.0</td>

            </tr>

          </tbody>

        </table>