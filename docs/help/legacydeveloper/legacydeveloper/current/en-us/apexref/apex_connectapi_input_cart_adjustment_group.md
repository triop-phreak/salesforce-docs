---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 75ceac8226d2642cf57524aacef451cb6de69423bfeacc29acb3b25f2d786130
title: ConnectApi.PromotionCartAdjustmentGroupInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_cart_adjustment_group.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_cart_adjustment_group.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9fa750c3e2347021c47eb1828d6b07431450529b44cd8e68abe4267e06eb756c
description: Cart adjustment group for a promotion.
---
# ConnectApi.PromotionCartAdjustmentGroupInput

Cart adjustment group for a promotion.

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d578929e46">Property</th>

              <th class="featureTableHeader vertical-align-top " id="d578929e49">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d578929e52">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d578929e55">Required or Optional</th>

              <th class="featureTableHeader vertical-align-top " id="d578929e58">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d578929e46 d578929e58" data-title="Property"><samp class="codeph apex_code">adjustmentBasis​Reference</samp></td>

              <td class="entry" headers="d578929e49" data-title="Type">String</td>

              <td class="entry" headers="d578929e52" data-title="Description"><span class="ph" id="adjustmentBasisReference"><a name="adjustmentBasisReference"><!-- --></a>ID of the associated coupon, if
                  applicable.</span></td>

              <td class="entry" headers="d578929e55" data-title="Required or Optional">Optional</td>

              <td class="entry" headers="d578929e46 d578929e58" data-title="Property">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d578929e46 d578929e58" data-title="Property"><samp class="codeph apex_code">adjustment​Description</samp></td>

              <td class="entry" headers="d578929e49" data-title="Type">String</td>

              <td class="entry" headers="d578929e52" data-title="Description"><span class="ph" id="adjustmentDescription"><a name="adjustmentDescription"><!-- --></a>Description of the price
                  adjustment.</span></td>

              <td class="entry" headers="d578929e55" data-title="Required or Optional">Optional</td>

              <td class="entry" headers="d578929e46 d578929e58" data-title="Property">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d578929e46 d578929e58" data-title="Property"><samp class="codeph apex_code">adjustmentType</samp></td>

              <td class="entry" headers="d578929e49" data-title="Type"><samp class="codeph apex_code"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#AdjustmentTypeEnum">ConnectApi.​AdjustmentType</a></samp></td>

              <td class="entry" headers="d578929e52" data-title="Description">
                <span class="ph" id="adjustmentType"><a name="adjustmentType"><!-- --></a>Type of price adjustment. Valid values are:</span>
                <ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph apex_code">AdjustmentAmount</samp>—The adjustment is a fixed amount.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">AdjustmentPercentage</samp>—The adjustment is a percentage.
                  </li>
                </ul>
              </td>

              <td class="entry" headers="d578929e55" data-title="Required or Optional">Required</td>

              <td class="entry" headers="d578929e46 d578929e58" data-title="Property">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d578929e46 d578929e58" data-title="Property"><samp class="codeph apex_code">adjustmentValue</samp></td>

              <td class="entry" headers="d578929e49" data-title="Type">String</td>

              <td class="entry" headers="d578929e52" data-title="Description"><span class="ph" id="adjustmentValue"><a name="adjustmentValue"><!-- --></a>Price value of the adjustment.</span></td>

              <td class="entry" headers="d578929e55" data-title="Required or Optional">Optional</td>

              <td class="entry" headers="d578929e46 d578929e58" data-title="Property">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d578929e46 d578929e58" data-title="Property"><samp class="codeph apex_code">baseAmount</samp></td>

              <td class="entry" headers="d578929e49" data-title="Type">String</td>

              <td class="entry" headers="d578929e52" data-title="Description"><span class="ph" id="baseAmount"><a name="baseAmount"><!-- --></a>Total amount of the adjustment.</span></td>

              <td class="entry" headers="d578929e55" data-title="Required or Optional">Optional</td>

              <td class="entry" headers="d578929e46 d578929e58" data-title="Property">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d578929e46 d578929e58" data-title="Property"><samp class="codeph apex_code">cartId</samp></td>

              <td class="entry" headers="d578929e49" data-title="Type">String</td>

              <td class="entry" headers="d578929e52" data-title="Description"><span class="ph" id="cartId"><a name="cartId"><!-- --></a>ID of the cart.</span></td>

              <td class="entry" headers="d578929e55" data-title="Required or Optional">Required</td>

              <td class="entry" headers="d578929e46 d578929e58" data-title="Property">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d578929e46 d578929e58" data-title="Property"><samp class="codeph apex_code">id</samp></td>

              <td class="entry" headers="d578929e49" data-title="Type">String</td>

              <td class="entry" headers="d578929e52" data-title="Description"><span class="ph" id="id"><a name="id"><!-- --></a>ID of the cart adjustment group.</span></td>

              <td class="entry" headers="d578929e55" data-title="Required or Optional">Required</td>

              <td class="entry" headers="d578929e46 d578929e58" data-title="Property">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d578929e46 d578929e58" data-title="Property"><samp class="codeph apex_code">priceAdjustment​CauseId</samp></td>

              <td class="entry" headers="d578929e49" data-title="Type">String</td>

              <td class="entry" headers="d578929e52" data-title="Description"><span class="ph" id="priceAdjustmentCauseId"><a name="priceAdjustmentCauseId"><!-- --></a>ID of the related promotion.</span></td>

              <td class="entry" headers="d578929e55" data-title="Required or Optional">Optional</td>

              <td class="entry" headers="d578929e46 d578929e58" data-title="Property">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d578929e46 d578929e58" data-title="Property"><samp class="codeph apex_code">priority</samp></td>

              <td class="entry" headers="d578929e49" data-title="Type">Integer</td>

              <td class="entry" headers="d578929e52" data-title="Description"><span class="ph" id="priority"><a name="priority"><!-- --></a>Where in the sequence of adjustments this adjustment was
                  applied.</span></td>

              <td class="entry" headers="d578929e55" data-title="Required or Optional">Optional</td>

              <td class="entry" headers="d578929e46 d578929e58" data-title="Property">60.0</td>

            </tr>

          </tbody>

        </table>