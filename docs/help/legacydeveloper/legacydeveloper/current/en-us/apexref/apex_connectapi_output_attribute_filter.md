---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: f94d088adca49e227f3a866e30a842a9d2c59d12d22edc0ce337702c4754f34f
title: ConnectApi.AttributeFilter
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_attribute_filter.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_attribute_filter.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5dc04a3cf4a310bd32f2df637cb99373a0278409748dcf0a46ca8a1eaea821dc
description: Represents the attribute filter output.
---
# ConnectApi.AttributeFilter

Represents the attribute filter output.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d809918e26">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d809918e28">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d809918e30">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d809918e32">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d809918e26" data-title="Property Name"><samp class="codeph apex_code">attributeId</samp></td>
              <td class="entry" headers="d809918e28" data-title="Type">String</td>
              <td class="entry" headers="d809918e30" data-title="Description"><span class="ph" id="attributeId"><a name="attributeId"><!-- --></a>ID of the attribute.</span></td>
              <td class="entry" headers="d809918e32" data-title="Available Version">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d809918e26" data-title="Property Name"><samp class="codeph apex_code">attributeName</samp></td>
              <td class="entry" headers="d809918e28" data-title="Type">String</td>
              <td class="entry" headers="d809918e30" data-title="Description"><span class="ph" id="attributeName"><a name="attributeName"><!-- --></a>Name of the attribute.</span></td>
              <td class="entry" headers="d809918e32" data-title="Available Version">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d809918e26" data-title="Property Name"><samp class="codeph apex_code">dateUnits</samp></td>
              <td class="entry" headers="d809918e28" data-title="Type">Datetime</td>
              <td class="entry" headers="d809918e30" data-title="Description"><span class="ph" id="dateUnits"><a name="dateUnits"><!-- --></a>Date units for the attribute.</span></td>
              <td class="entry" headers="d809918e32" data-title="Available Version">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d809918e26" data-title="Property Name"><samp class="codeph apex_code">operator</samp></td>
              <td class="entry" headers="d809918e28" data-title="Type">String</td>
              <td class="entry" headers="d809918e30" data-title="Description"><span class="ph" id="operator"><a name="operator"><!-- --></a>Operator for the attribute.</span></td>
              <td class="entry" headers="d809918e32" data-title="Available Version">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d809918e26" data-title="Property Name"><samp class="codeph apex_code">type</samp></td>

              <td class="entry" headers="d809918e28" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#FilterOperatorDataTypeEnum"><samp class="codeph apex_code">FilterOperatorDataTypeEnum</samp></a></td>

              <td class="entry" headers="d809918e30" data-title="Description">Type of attribute.<ul class="ul bulletList">
                  <li class="li"><samp class="codeph nolang">FilterOperatorDataTypeBoolean</samp></li>
                  <li class="li"><samp class="codeph nolang">FilterOperatorDataTypeDate</samp></li>
                  <li class="li"><samp class="codeph nolang">FilterOperatorDataTypeDateOnly</samp></li>
                  <li class="li"><samp class="codeph nolang">FilterOperatorDataTypeExactlyRelativeDate</samp></li>
                  <li class="li"><samp class="codeph nolang">FilterOperatorDataTypeNumber</samp></li>
                  <li class="li"><samp class="codeph nolang">FilterOperatorDataTypeRelateToNowDate</samp></li>
                  <li class="li"><samp class="codeph nolang">FilterOperatorDataTypeText</samp></li>
                </ul>
              </td>
              <td class="entry" headers="d809918e32" data-title="Available Version">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d809918e26" data-title="Property Name"><samp class="codeph apex_code">values</samp></td>
              <td class="entry" headers="d809918e28" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;String&gt;
              </td>
              <td class="entry" headers="d809918e30" data-title="Description"><span class="ph" id="values"><a name="values"><!-- --></a>Values for the attribute.</span></td>
              <td class="entry" headers="d809918e32" data-title="Available Version">60.0</td>
            </tr>
          </tbody>
        </table>