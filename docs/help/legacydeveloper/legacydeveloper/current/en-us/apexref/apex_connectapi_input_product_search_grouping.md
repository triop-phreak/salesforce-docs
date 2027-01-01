---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 1989aa4473e3ef64521d0c65481bd38fb726c3960554e1f3e89ec6cb0fb8e154
title: ConnectApi.ProductSearchGroupingInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_product_search_grouping.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_product_search_grouping.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 45979ddbc8bcc2420a4302561dfcff8fa83fa13f6b08191f15b1a6122a1bf563
description: Grouping information for product search results.
---
# ConnectApi.ProductSearchGroupingInput

Grouping information for product search results.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d703979e27">Property</th>
              <th class="featureTableHeader vertical-align-top " id="d703979e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d703979e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d703979e33">Required or Optional</th>
              <th class="featureTableHeader vertical-align-top " id="d703979e35">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d703979e27 d703979e35" data-title="Property"><samp class="codeph apex_code">groupingOption</samp></td>
              <td class="entry" headers="d703979e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#CommerceSearchGroupingOptionEnum"><samp class="codeph apex_code">ConnectApi.​CommerceSearch​GroupingOption</samp></a></td>
              <td class="entry" headers="d703979e31" data-title="Description">Grouping option for search results. Values are:<ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph apex_code">BestMatch</samp>—Search results are grouped
                    by the best-match product of the variation group.
                  </li>

                  <li class="li">
                    <samp class="codeph apex_code">NoGrouping</samp>—Search results aren’t
                    grouped.
                  </li>

                  <li class="li">
                    <samp class="codeph apex_code">VariationParent</samp>—Search results are
                    grouped by the variation parent.
                  </li>

                </ul>
              </td>
              <td class="entry" headers="d703979e33" data-title="Required or Optional">Required</td>
              <td class="entry" headers="d703979e27 d703979e35" data-title="Property">52.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d703979e27 d703979e35" data-title="Property"><samp class="codeph apex_code">topProductType</samp></td>
              <td class="entry" headers="d703979e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#CommerceSearchTopProductTypeEnum"><samp class="codeph apex_code">ConnectApi.​CommerceSearch​TopProductType</samp></a></td>
              <td class="entry" headers="d703979e31" data-title="Description">Type of the top product to return for each product group in search results. Value is:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph apex_code">VariationParent</samp></li>

                </ul>
                <p class="p">If <samp class="codeph nolang">NoGrouping</samp> is specified for <samp class="codeph nolang">groupingOption</samp>, <samp class="codeph nolang">topProductType</samp> is ignored.</p>
              </td>
              <td class="entry" headers="d703979e33" data-title="Required or Optional">Optional</td>
              <td class="entry" headers="d703979e27 d703979e35" data-title="Property">52.0—62.0</td>
            </tr>
          </tbody>
        </table>