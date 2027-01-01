---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 514887a6509b763b4af02c4fb5a581ea34c9db63fe0df94672d6bbcca2d5669d
title: ConnectApi.OrchestrationStageInstance
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_flow_orchestration_stage_instance.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_flow_orchestration_stage_instance.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 47a94b8189263dc371b089f2f636ca87ab5241100a04b5f31b3dc4831dc40b64
description: Orchestration stage instance.
---
# ConnectApi.OrchestrationStageInstance

Orchestration stage instance.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1010257e27">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d1010257e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d1010257e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d1010257e33">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1010257e27" data-title="Property Name"><samp class="codeph apex_code">completionTime</samp></td>

              <td class="entry" headers="d1010257e29" data-title="Type">String</td>

              <td class="entry" headers="d1010257e31" data-title="Description"><span class="ph" id="completionTime"><a name="completionTime"><!-- --></a>The duration of the stage in seconds.</span></td>

              <td class="entry" headers="d1010257e33" data-title="Available Version">63.0</td>

            </tr>
            <tr>
              <td class="entry" headers="d1010257e27" data-title="Property Name"><samp class="codeph apex_code">id</samp></td>
              <td class="entry" headers="d1010257e29" data-title="Type">String</td>
              <td class="entry" headers="d1010257e31" data-title="Description"><span class="ph" id="id"><a name="id"><!-- --></a>ID of the orchestration stage instance.</span></td>
              <td class="entry" headers="d1010257e33" data-title="Available Version">54.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1010257e27" data-title="Property Name"><samp class="codeph apex_code">label</samp></td>
              <td class="entry" headers="d1010257e29" data-title="Type">String</td>
              <td class="entry" headers="d1010257e31" data-title="Description"><span class="ph" id="label"><a name="label"><!-- --></a>Orchestration stage instance label.</span></td>
              <td class="entry" headers="d1010257e33" data-title="Available Version">54.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1010257e27" data-title="Property Name"><samp class="codeph apex_code">name</samp></td>
              <td class="entry" headers="d1010257e29" data-title="Type">String</td>
              <td class="entry" headers="d1010257e31" data-title="Description"><span class="ph" id="name"><a name="name"><!-- --></a>Orchestration stage instance name.</span></td>
              <td class="entry" headers="d1010257e33" data-title="Available Version">54.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1010257e27" data-title="Property Name"><samp class="codeph apex_code">status</samp></td>
              <td class="entry" headers="d1010257e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#OrchestrationInstanceStatusEnum"><samp class="codeph apex_code">ConnectApi.​Orchestration​Status</samp></a></td>
              <td class="entry" headers="d1010257e31" data-title="Description">Status of the orchestration instance.
                Values are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph apex_code">Canceled</samp></li>
                  <li class="li"><samp class="codeph apex_code">Completed</samp></li>
                  <li class="li"><samp class="codeph apex_code">Discontinued</samp></li>
                  <li class="li"><samp class="codeph apex_code">Error</samp></li>
                  <li class="li"><samp class="codeph apex_code">InProgress</samp></li>
                  <li class="li"><samp class="codeph apex_code">NotStarted</samp></li>
                  <li class="li"><samp class="codeph apex_code">Suspended</samp></li>
                </ul>
              </td>
              <td class="entry" headers="d1010257e33" data-title="Available Version">54.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1010257e27" data-title="Property Name"><samp class="codeph apex_code">stepInstances</samp></td>
              <td class="entry" headers="d1010257e29" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_flow_orchestration_step_instance.htm" title="Orchestration step instance."><samp class="codeph apex_code">ConnectApi.​OrchestrationStep​Instance</samp></a>&gt;
              </td>
              <td class="entry" headers="d1010257e31" data-title="Description"><span class="ph" id="stepInstances"><a name="stepInstances"><!-- --></a>Orchestration stage instance steps.</span></td>
              <td class="entry" headers="d1010257e33" data-title="Available Version">54.0</td>
            </tr>
          </tbody>
        </table>

#### See Also

- [ConnectApi.OrchestrationInstance](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_flow_orchestration_instance.htm "Orchestration instance.")