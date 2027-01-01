---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: e6f16353104b3f98bd2fad8d2e84fc9677935f9ac2ad7e1bb3b9974f76926c98
title: ConnectApi.AttributeFilterInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_attribute_filter.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_attribute_filter.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74315db519a11acd7ebfcf7a8a2a5995638082f8e8e043eefc979083f2ca0c76
description: Represents the attribute filter input.
---
# ConnectApi.AttributeFilterInput

Represents the attribute filter input.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d553908e26">Property</th>
              <th class="featureTableHeader vertical-align-top " id="d553908e28">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d553908e30">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d553908e32">Required or Optional</th>
              <th class="featureTableHeader vertical-align-top " id="d553908e34">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d553908e26 d553908e34" data-title="Property"><samp class="codeph apex_code">attributeId</samp></td>
              <td class="entry" headers="d553908e28" data-title="Type">String</td>
              <td class="entry" headers="d553908e30" data-title="Description"><span class="ph" id="attributeId"><a name="attributeId"><!-- --></a>ID of the attribute.</span></td>
              <td class="entry" headers="d553908e32" data-title="Required or Optional"></td>
              <td class="entry" headers="d553908e26 d553908e34" data-title="Property">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d553908e26 d553908e34" data-title="Property"><samp class="codeph apex_code">attributeName</samp></td>
              <td class="entry" headers="d553908e28" data-title="Type">String</td>
              <td class="entry" headers="d553908e30" data-title="Description"><span class="ph" id="attributeName"><a name="attributeName"><!-- --></a>Name of the attribute.</span></td>
              <td class="entry" headers="d553908e32" data-title="Required or Optional"></td>
              <td class="entry" headers="d553908e26 d553908e34" data-title="Property">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d553908e26 d553908e34" data-title="Property"><samp class="codeph apex_code">dateUnits</samp></td>
              <td class="entry" headers="d553908e28" data-title="Type">Datetime</td>
              <td class="entry" headers="d553908e30" data-title="Description"><span class="ph" id="dateUnits"><a name="dateUnits"><!-- --></a>Date unit filter.</span></td>
              <td class="entry" headers="d553908e32" data-title="Required or Optional"></td>
              <td class="entry" headers="d553908e26 d553908e34" data-title="Property">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d553908e26 d553908e34" data-title="Property"><samp class="codeph apex_code">operator</samp></td>
              <td class="entry" headers="d553908e28" data-title="Type">String</td>
              <td class="entry" headers="d553908e30" data-title="Description"><span class="ph" id="operator"><a name="operator"><!-- --></a>Operator of the attribute.</span></td>
              <td class="entry" headers="d553908e32" data-title="Required or Optional"></td>
              <td class="entry" headers="d553908e26 d553908e34" data-title="Property">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d553908e26 d553908e34" data-title="Property"><samp class="codeph apex_code">type</samp></td>

              <td class="entry" headers="d553908e28" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#FilterOperatorDataTypeEnum"><samp class="codeph apex_code">FilterOperatorDataTypeEnum</samp></a></td>

              <td class="entry" headers="d553908e30" data-title="Description">Type of attribute.<ul class="ul bulletList">
                  <li class="li"><samp class="codeph nolang">FilterOperatorDataTypeBoolean</samp></li>
                  <li class="li"><samp class="codeph nolang">FilterOperatorDataTypeDate</samp></li>
                  <li class="li"><samp class="codeph nolang">FilterOperatorDataTypeDateOnly</samp></li>
                  <li class="li"><samp class="codeph nolang">FilterOperatorDataTypeExactlyRelativeDate</samp></li>
                  <li class="li"><samp class="codeph nolang">FilterOperatorDataTypeNumber</samp></li>
                  <li class="li"><samp class="codeph nolang">FilterOperatorDataTypeRelateToNowDate</samp></li>
                  <li class="li"><samp class="codeph nolang">FilterOperatorDataTypeText</samp></li>
                </ul>
              </td>
              <td class="entry" headers="d553908e32" data-title="Required or Optional"></td>
              <td class="entry" headers="d553908e26 d553908e34" data-title="Property">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d553908e26 d553908e34" data-title="Property"><samp class="codeph apex_code">value</samp></td>
              <td class="entry" headers="d553908e28" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<samp class="codeph apex_code"><span class="keyword">String</span></samp>&gt;
              </td>
              <td class="entry" headers="d553908e30" data-title="Description"><span class="ph" id="value"><a name="value"><!-- --></a>Filter values.</span></td>
              <td class="entry" headers="d553908e32" data-title="Required or Optional"></td>
              <td class="entry" headers="d553908e26 d553908e34" data-title="Property">60.0</td>
            </tr>
          </tbody>
        </table>