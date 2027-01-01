---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 7a3d80a29880c3b1afa1710f603d1dc70bb73c1fe124cf94649aa2845b0359d7
title: ConnectApi.SearchFilter
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_filter_inpu.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_filter_inpu.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1405f4d7dbb7ca84626cb3fbdd9f8313113966fc851f4cba687b40874f56e35
description: Filter input for object search.
---
# ConnectApi.SearchFilter

Filter input for object search.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d647890e27">Property</th>

              <th class="featureTableHeader vertical-align-top " id="d647890e30">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d647890e33">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d647890e36">Required or Optional</th>

              <th class="featureTableHeader vertical-align-top " id="d647890e39">Available Version</th>

            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d647890e27 d647890e39" data-title="Property"><samp class="codeph apex_code">field</samp></td>
              <td class="entry" headers="d647890e30" data-title="Type">String</td>
              <td class="entry" headers="d647890e33" data-title="Description">Field to use in the filter.</td>
              <td class="entry" headers="d647890e36" data-title="Required or Optional">Optional</td>
              <td class="entry" headers="d647890e27 d647890e39" data-title="Property">63.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d647890e27 d647890e39" data-title="Property"><samp class="codeph apex_code">operator</samp></td>
              <td class="entry" headers="d647890e30" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#FilterOperatorEnum"><samp class="codeph apex_code">ConnectApi.​FilterOperator</samp></a></td>
              <td class="entry" headers="d647890e33" data-title="Description">Filter operator. Values are:<ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph nolang">EqOp</samp>—Equal
                  </li>
                  <li class="li">
                    <samp class="codeph nolang">ExcludesOp</samp>—Excludes
                  </li>
                  <li class="li">
                    <samp class="codeph nolang">GtOp</samp>—Greater than
                  </li>
                  <li class="li">
                    <samp class="codeph nolang">GteOp</samp>—Greater than or equal
                  </li>
                  <li class="li">
                    <samp class="codeph nolang">InOp</samp>—In
                  </li>
                  <li class="li">
                    <samp class="codeph nolang">IncludesOp</samp>—Includes
                  </li>
                  <li class="li">
                    <samp class="codeph nolang">LikeOp</samp>—Like
                  </li>
                  <li class="li">
                    <samp class="codeph nolang">LtOp</samp>—Less than
                  </li>
                  <li class="li">
                    <samp class="codeph nolang">LteOp</samp>—Less than or equal
                  </li>
                  <li class="li">
                    <samp class="codeph nolang">NeOp</samp>—Not equal
                  </li>
                  <li class="li">
                    <samp class="codeph nolang">NinOp</samp>—Not in
                  </li>
                </ul>
              </td>
              <td class="entry" headers="d647890e36" data-title="Required or Optional">Optional</td>
              <td class="entry" headers="d647890e27 d647890e39" data-title="Property">63.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d647890e27 d647890e39" data-title="Property"><samp class="codeph apex_code">values</samp></td>
              <td class="entry" headers="d647890e30" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_abstract_list_inpu.htm" title="Primitive list input."><samp class="codeph apex_code">ConnectApi.​AbstractList</samp></a>&gt;
              </td>
              <td class="entry" headers="d647890e33" data-title="Description">Values of the filter, it can be a List of String, Boolean, Long, or Double. Do not mix data
                types for filter values, for example, <samp class="codeph nolang">["A", "B",
                  "C"]</samp> is valid, but <samp class="codeph nolang">["A", -7, false]</samp>
                isn't.</td>
              <td class="entry" headers="d647890e36" data-title="Required or Optional">Optional</td>
              <td class="entry" headers="d647890e27 d647890e39" data-title="Property">63.0</td>
            </tr>
          </tbody>
        </table>

#### See Also

- [ConnectApi.SearchRequest](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_search_reques.htm "Search request input for searching an object.")