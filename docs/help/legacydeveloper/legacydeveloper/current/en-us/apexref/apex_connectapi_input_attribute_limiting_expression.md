---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: ab6ee999c020d7f3eae58493d70db4fd3ace28e0c043e3764f0392b0ea0d00b6
title: ConnectApi.AttributeLimitingExpressionInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_attribute_limiting_expression.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_attribute_limiting_expression.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46788a328288f3bed0dcd40af9133aea2a3cd5747d95f2fced72318ba0a6a9c7
description: Represents the limiting expression input for an activation.
---
# ConnectApi.AttributeLimitingExpressionInput

Represents the limiting expression input for an activation.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d554826e26">Property</th>
              <th class="featureTableHeader vertical-align-top " id="d554826e28">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d554826e30">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d554826e32">Required or Optional</th>
              <th class="featureTableHeader vertical-align-top " id="d554826e34">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d554826e26 d554826e34" data-title="Property"><samp class="codeph apex_code">attributeName</samp></td>
              <td class="entry" headers="d554826e28" data-title="Type">String</td>
              <td class="entry" headers="d554826e30" data-title="Description"><span class="ph" id="attributeName"><a name="attributeName"><!-- --></a>Name of the attribute.</span></td>
              <td class="entry" headers="d554826e32" data-title="Required or Optional"></td>
              <td class="entry" headers="d554826e26 d554826e34" data-title="Property">63.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d554826e26 d554826e34" data-title="Property"><samp class="codeph apex_code">entityName</samp></td>
              <td class="entry" headers="d554826e28" data-title="Type">String</td>
              <td class="entry" headers="d554826e30" data-title="Description"><span class="ph" id="entityName"><a name="entityName"><!-- --></a>Name of the entity.</span></td>
              <td class="entry" headers="d554826e32" data-title="Required or Optional"></td>
              <td class="entry" headers="d554826e26 d554826e34" data-title="Property">63.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d554826e26 d554826e34" data-title="Property"><samp class="codeph apex_code">order</samp></td>

              <td class="entry" headers="d554826e28" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#FilterSortOrderEnum"><samp class="codeph apex_code">FilterSortOrderEnum</samp></a></td>

              <td class="entry" headers="d554826e30" data-title="Description">The sort order for filtering.<ul class="ul bulletList">
                  <li class="li"><samp class="codeph nolang">FilterSortOrderAsc</samp></li>
                  <li class="li"><samp class="codeph nolang">FilterSortOrderDesc</samp></li>
                </ul>
              </td>
              <td class="entry" headers="d554826e32" data-title="Required or Optional"></td>
              <td class="entry" headers="d554826e26 d554826e34" data-title="Property">63.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d554826e26 d554826e34" data-title="Property"><samp class="codeph apex_code">queryPathConfig</samp></td>
              <td class="entry" headers="d554826e28" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_query_path_config.htm" title="Represents the query path configuration input."><samp class="codeph apex_code">ConnectApi.QueryPathInputConfig</samp>&gt;</a>
              </td>
              <td class="entry" headers="d554826e30" data-title="Description"><span class="ph" id="queryPathConfig"><a name="queryPathConfig"><!-- --></a>Query path configuration input.</span></td>
              <td class="entry" headers="d554826e32" data-title="Required or Optional"></td>
              <td class="entry" headers="d554826e26 d554826e34" data-title="Property">63.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d554826e26 d554826e34" data-title="Property"><samp class="codeph apex_code">type</samp></td>
              <td class="entry" headers="d554826e28" data-title="Type">String</td>
              <td class="entry" headers="d554826e30" data-title="Description"><span class="ph" id="type"><a name="type"><!-- --></a>Type of attribute.</span></td>
              <td class="entry" headers="d554826e32" data-title="Required or Optional"></td>
              <td class="entry" headers="d554826e26 d554826e34" data-title="Property">63.0</td>
            </tr>
          </tbody>
        </table>