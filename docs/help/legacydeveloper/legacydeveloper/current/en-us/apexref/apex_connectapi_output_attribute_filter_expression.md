---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 8cdcb17a1443c358f515b8e04456595fe41072d6733221d3bb907d323571d065
title: ConnectApi.AttributeFilterExpression
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_attribute_filter_expression.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_attribute_filter_expression.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43d1b8ceb596c056576f1ec34fc66b33c21f2d6172364aedf7ff1ae111717470
description: Represents the activation attribute filter expression.
---
# ConnectApi.AttributeFilterExpression

Represents the activation attribute filter expression.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d810649e26">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d810649e28">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d810649e30">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d810649e32">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d810649e26" data-title="Property Name"><samp class="codeph apex_code">conjunction</samp></td>

              <td class="entry" headers="d810649e28" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#FilterConjunctionEnum"><samp class="codeph apex_code">FilterConjunctionEnum</samp></a></td>

              <td class="entry" headers="d810649e30" data-title="Description">Conjunction for the activation attribute filter expression.<ul class="ul bulletList">
                  <li class="li"><samp class="codeph nolang">FilterConjunctionAnd</samp></li>
                  <li class="li"><samp class="codeph nolang">FilterConjunctionOr</samp></li>
                </ul>
              </td>
              <td class="entry" headers="d810649e32" data-title="Available Version">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d810649e26" data-title="Property Name"><samp class="codeph apex_code">filters</samp></td>
              <td class="entry" headers="d810649e28" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_attribute_filter.htm" title="Represents the attribute filter output."><samp class="codeph apex_code">ConnectApi.AttributeFilter</samp>&gt;</a>
              </td>
              <td class="entry" headers="d810649e30" data-title="Description"><span class="ph" id="filters"><a name="filters"><!-- --></a>List of attribute filters.</span></td>
              <td class="entry" headers="d810649e32" data-title="Available Version">60.0</td>
            </tr>
          </tbody>
        </table>