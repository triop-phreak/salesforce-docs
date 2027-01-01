---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: a84dd3245546fd6a8b948f2e8eb5734ea8f3e2d7b603e9772b49d43ab5f751d5
title: ConnectApi.NBAFlowAction
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_n_b_a_flow_action.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_n_b_a_flow_action.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: b234e65ef03e5c0af4dbf36ba76286cd2e168158dbd2281fc7001458f87d9a1b
description: A recommended flow.
---
# ConnectApi.NBAFlowAction

A recommended flow.

Subclass of [ConnectApi.AbstractNBAAction](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstract_n_b_a_action.htm "A recommended action of recommendation strategy.").

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1086881e47">Property Name</th>

              <th class="featureTableHeader vertical-align-top " id="d1086881e50">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d1086881e53">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d1086881e56">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1086881e47" data-title="Property Name"><samp class="codeph apex_code">flowLabel</samp></td>

              <td class="entry" headers="d1086881e50" data-title="Type">String</td>

              <td class="entry" headers="d1086881e53" data-title="Description"><span class="ph" id="flowLabel"><a name="flowLabel"><!-- --></a>Label of the recommended flow.</span></td>

              <td class="entry" headers="d1086881e56" data-title="Available Version">47.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1086881e47" data-title="Property Name"><samp class="codeph apex_code">flowType</samp></td>

              <td class="entry" headers="d1086881e50" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#NBAFlowTypeEnum"><samp class="codeph apex_code">ConnectApi.​NBAFlowType</samp></a></td>

              <td class="entry" headers="d1086881e53" data-title="Description">Type of recommended flow.
                Values are:<ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph apex_code">AutoLaunchedFlow</samp>—Autolaunched flow that runs in the background.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">Flow</samp>—Screen flow that accepts user inputs.
                  </li>
                </ul>
              </td>

              <td class="entry" headers="d1086881e56" data-title="Available Version">47.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1086881e47" data-title="Property Name"><samp class="codeph apex_code">id</samp></td>

              <td class="entry" headers="d1086881e50" data-title="Type">String</td>

              <td class="entry" headers="d1086881e53" data-title="Description"><span class="ph" id="id"><a name="id"><!-- --></a>ID of the flow.</span></td>

              <td class="entry" headers="d1086881e56" data-title="Available Version">45.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1086881e47" data-title="Property Name"><samp class="codeph apex_code">name</samp></td>

              <td class="entry" headers="d1086881e50" data-title="Type">String</td>

              <td class="entry" headers="d1086881e53" data-title="Description"><span class="ph" id="name"><a name="name"><!-- --></a>Name of the flow.</span></td>

              <td class="entry" headers="d1086881e56" data-title="Available Version">45.0</td>

            </tr>

          </tbody>

        </table>