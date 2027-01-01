---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: f5f45c594ae700bff6a3e423f7ca7e47530b9e211f48e26ff1a090f37797b2c7
title: ConnectApi.DmoFilterLimitInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_dmo_filter_limit.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_dmo_filter_limit.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1535cedbc09144390417add7112c1b39a27e6c969f552100fcde3182ab724cb0
description: Represents the DMO filter limit input.
---
# ConnectApi.DmoFilterLimitInput

Represents the DMO filter limit input.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d627688e26">Property</th>
              <th class="featureTableHeader vertical-align-top " id="d627688e28">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d627688e30">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d627688e32">Required or Optional</th>
              <th class="featureTableHeader vertical-align-top " id="d627688e34">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d627688e26 d627688e34" data-title="Property"><samp class="codeph apex_code">attributeName</samp></td>
              <td class="entry" headers="d627688e28" data-title="Type">String</td>
              <td class="entry" headers="d627688e30" data-title="Description"><span class="ph" id="attributeName"><a name="attributeName"><!-- --></a>Name of the attribute.</span></td>
              <td class="entry" headers="d627688e32" data-title="Required or Optional"></td>
              <td class="entry" headers="d627688e26 d627688e34" data-title="Property">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d627688e26 d627688e34" data-title="Property"><samp class="codeph apex_code">maxNumberOfValues</samp></td>
              <td class="entry" headers="d627688e28" data-title="Type">Integer</td>
              <td class="entry" headers="d627688e30" data-title="Description"><span class="ph" id="maxNumberOfValues"><a name="maxNumberOfValues"><!-- --></a>Max number of values to return.</span></td>
              <td class="entry" headers="d627688e32" data-title="Required or Optional"></td>
              <td class="entry" headers="d627688e26 d627688e34" data-title="Property">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d627688e26 d627688e34" data-title="Property"><samp class="codeph apex_code">order</samp></td>

              <td class="entry" headers="d627688e28" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#FilterSortOrderEnum"><samp class="codeph apex_code">FilterSortOrderEnum</samp></a></td>

              <td class="entry" headers="d627688e30" data-title="Description">The sort order for filtering.<ul class="ul bulletList">
                  <li class="li"><samp class="codeph nolang">FilterSortOrderAsc</samp></li>
                  <li class="li"><samp class="codeph nolang">FilterSortOrderDesc</samp></li>
                </ul>
              </td>
              <td class="entry" headers="d627688e32" data-title="Required or Optional"></td>
              <td class="entry" headers="d627688e26 d627688e34" data-title="Property">60.0</td>
            </tr>
          </tbody>
        </table>