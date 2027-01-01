---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 682205755a8323be33c41272302fbfbcb50d75df61bf0237a011df18d89314f9
title: ConnectApi.AbstractNBAAction
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_abstract_n_b_a_action.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstract_n_b_a_action.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ecf0680328a1ae22eede258dc4a7ce8c27cf5df5490f188e4289862a53acee1
description: A recommended action of recommendation strategy.
---
# ConnectApi.AbstractNBAAction

A recommended action of recommendation strategy.

This class is abstract.

Superclass of [ConnectApi.NBAFlowAction](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_n_b_a_flow_action.htm "A recommended flow.").

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d775735e50">Property Name</th>

              <th class="featureTableHeader vertical-align-top " id="d775735e53">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d775735e56">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d775735e59">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d775735e50" data-title="Property Name"><samp class="codeph apex_code">parameters</samp></td>

              <td class="entry" headers="d775735e53" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<samp class="codeph apex_code"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_n_b_a_action_paramete.htm" title="A parameter for an action.">ConnectApi.NBAActionParameter</a></samp>&gt;
              </td>

              <td class="entry" headers="d775735e56" data-title="Description"><span class="ph" id="parameters"><a name="parameters"><!-- --></a>List of parameters to pass to the action.</span></td>

              <td class="entry" headers="d775735e59" data-title="Available Version">45.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d775735e50" data-title="Property Name"><samp class="codeph apex_code">type</samp></td>

              <td class="entry" headers="d775735e53" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#NBAActionTypeEnum"><samp class="codeph apex_code">ConnectApi.​NBAActionType</samp></a></td>

              <td class="entry" headers="d775735e56" data-title="Description">Type of action.
                Values are:<ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph apex_code">Flow</samp>—Automated process tool with multiple subtypes.
                  </li>
                </ul>
              </td>

              <td class="entry" headers="d775735e59" data-title="Available Version">45.0</td>

            </tr>

          </tbody>

        </table>

#### See Also

- [ConnectApi.NBARecommendation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_n_b_a_recommendation.htm "A recommendation returned by a recommendation strategy.")