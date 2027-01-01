---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 40cfa4614eadaf29dd1bd4e4ebb182df95143496fb783136fac0792d04a651dd
title: ConnectApi.CartPromotionOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_cart_promotion_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cart_promotion_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 87267f48ac2a540cb75a868e0871d64593496e45cbd48094e04aa09d54c6e9f0
description: A promotion associated with a cart.
---
# ConnectApi.CartPromotionOutputRepresentation

A promotion associated with a cart.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d849165e27">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d849165e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d849165e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d849165e33">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d849165e27" data-title="Property Name"><samp class="codeph apex_code">adjustmentAmount</samp></td>
              <td class="entry" headers="d849165e29" data-title="Type">String</td>
              <td class="entry" headers="d849165e31" data-title="Description"><span class="ph" id="adjustmentAmount"><a name="adjustmentAmount"><!-- --></a>Adjustment amount out of the promotion.</span></td>
              <td class="entry" headers="d849165e33" data-title="Available Version">53.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d849165e27" data-title="Property Name"><samp class="codeph apex_code">couponCode</samp></td>
              <td class="entry" headers="d849165e29" data-title="Type">String</td>
              <td class="entry" headers="d849165e31" data-title="Description">Coupon code for a promotion. A coupon code is available only for manual promotions, not for automatic promotions.</td>
              <td class="entry" headers="d849165e33" data-title="Available Version">54.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d849165e27" data-title="Property Name"><samp class="codeph apex_code">currencyIsoCode</samp></td>
              <td class="entry" headers="d849165e29" data-title="Type">String</td>
              <td class="entry" headers="d849165e31" data-title="Description"><span class="ph" id="currencyIsoCode"><a name="currencyIsoCode"><!-- --></a>Currency ISO code associated with the cart.</span></td>
              <td class="entry" headers="d849165e33" data-title="Available Version">57.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d849165e27" data-title="Property Name"><samp class="codeph apex_code">displayName</samp></td>
              <td class="entry" headers="d849165e29" data-title="Type">String</td>
              <td class="entry" headers="d849165e31" data-title="Description">Localized display name of the promotion.</td>
              <td class="entry" headers="d849165e33" data-title="Available Version">52.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d849165e27" data-title="Property Name"><samp class="codeph apex_code">promotionId</samp></td>
              <td class="entry" headers="d849165e29" data-title="Type">String</td>
              <td class="entry" headers="d849165e31" data-title="Description"><span class="ph" id="promotionId"><a name="promotionId"><!-- --></a>ID of the promotion.</span></td>
              <td class="entry" headers="d849165e33" data-title="Available Version">53.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d849165e27" data-title="Property Name"><samp class="codeph apex_code">targetType</samp></td>
              <td class="entry" headers="d849165e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#CartPromotionTypeEnum"><samp class="codeph apex_code">ConnectApi.​CartPromotion​Type</samp></a></td>
              <td class="entry" headers="d849165e31" data-title="Description">Promotion target type. Values are:<ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph nolang">Cart</samp>—Promotion targets a cart.
                  </li>
                  <li class="li">
                    <samp class="codeph nolang">Item</samp>—Promotion targets an item in a cart.
                  </li>
                </ul>
              </td>
              <td class="entry" headers="d849165e33" data-title="Available Version">53.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d849165e27" data-title="Property Name"><samp class="codeph apex_code">termsAndConditions</samp></td>
              <td class="entry" headers="d849165e29" data-title="Type">String</td>
              <td class="entry" headers="d849165e31" data-title="Description">Localized terms and conditions for the promotion.</td>
              <td class="entry" headers="d849165e33" data-title="Available Version">53.0</td>
            </tr>
          </tbody>
        </table>