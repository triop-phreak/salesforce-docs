---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: a8d1fa4eb4730cb90b4b83529c7b89ac88f114ec627f7b4f5c207c296d7fd2c4
title: ConnectApi.Audience
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_audience.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_audience.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1913680c534f62e6f58f225c8875d1099c35be997bf5c696750c8a69d208501
description: A personalization audience.
---
# ConnectApi.Audience

A personalization audience.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d810989e27">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d810989e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d810989e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d810989e33">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d810989e27" data-title="Property Name"><samp class="codeph apex_code">criteria</samp></td>
              <td class="entry" headers="d810989e29" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_audience_criteria_details.htm" title="Personalization audience criteria."><samp class="codeph apex_code">ConnectApi.​AudienceCriteria​Detail</samp></a>&gt;
              </td>
              <td class="entry" headers="d810989e31" data-title="Description">Criteria details for the audience.</td>
              <td class="entry" headers="d810989e33" data-title="Available Version">48.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d810989e27" data-title="Property Name"><samp class="codeph apex_code">customFormula</samp></td>
              <td class="entry" headers="d810989e29" data-title="Type">String</td>
              <td class="entry" headers="d810989e31" data-title="Description">Custom formula for the audience criteria. For example, (1 AND 2) OR 3.</td>
              <td class="entry" headers="d810989e33" data-title="Available Version">48.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d810989e27" data-title="Property Name"><samp class="codeph apex_code">formulaFilterType</samp></td>
              <td class="entry" headers="d810989e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#FormulaFilterType"><samp class="codeph apex_code">ConnectApi.​FormulaFilterType</samp></a></td>
              <td class="entry" headers="d810989e31" data-title="Description">Formula filter type for the personalization audience. Values
                are:<ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph apex_code">AllCriteriaMatch</samp>—All audience criteria are true (AND operation).
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">AnyCriterionMatches</samp>—Any audience criterion is true (OR operation).
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">CustomLogicMatches</samp>—Audience criteria match the custom formula (for example, (1 AND 2) OR 3).
                  </li>
                </ul>
              </td>
              <td class="entry" headers="d810989e33" data-title="Available Version">48.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d810989e27" data-title="Property Name"><samp class="codeph apex_code">id</samp></td>
              <td class="entry" headers="d810989e29" data-title="Type">String</td>
              <td class="entry" headers="d810989e31" data-title="Description">ID of the audience.</td>
              <td class="entry" headers="d810989e33" data-title="Available Version">48.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d810989e27" data-title="Property Name"><samp class="codeph apex_code">name</samp></td>
              <td class="entry" headers="d810989e29" data-title="Type">String</td>
              <td class="entry" headers="d810989e31" data-title="Description">Name of the audience.</td>
              <td class="entry" headers="d810989e33" data-title="Available Version">48.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d810989e27" data-title="Property Name"><samp class="codeph apex_code">targets</samp></td>
              <td class="entry" headers="d810989e29" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_audience_target_assignment.htm" title="Target assignments for a personalization audience."><samp class="codeph apex_code">ConnectApi.​AudienceTarget​Assignment</samp></a>&gt;
              </td>
              <td class="entry" headers="d810989e31" data-title="Description">Target assignments for the audience.</td>
              <td class="entry" headers="d810989e33" data-title="Available Version">48.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d810989e27" data-title="Property Name"><samp class="codeph apex_code">url</samp></td>
              <td class="entry" headers="d810989e29" data-title="Type">String</td>
              <td class="entry" headers="d810989e31" data-title="Description">URL to this audience.</td>
              <td class="entry" headers="d810989e33" data-title="Available Version">48.0</td>
            </tr>
          </tbody>
        </table>

#### See Also

- [ConnectApi.AudienceCollection](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_audience_collection.htm "Collection of personalization audiences.")