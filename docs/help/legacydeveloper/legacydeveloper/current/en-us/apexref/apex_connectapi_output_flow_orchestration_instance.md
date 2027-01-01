---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 6053c4934624a8b4b958cf79282d589837048cdaf7ff4eb41e6238114e40ec73
title: ConnectApi.OrchestrationInstance
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_flow_orchestration_instance.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_flow_orchestration_instance.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2399b9bf411a24618f093200c492a684b717932a57fe13033a940317d1205915
description: Orchestration instance.
---
# ConnectApi.OrchestrationInstance

Orchestration instance.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1009109e27">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d1009109e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d1009109e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d1009109e33">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1009109e27" data-title="Property Name"><samp class="codeph apex_code">flowDefinition​DeveloperName</samp></td>
              <td class="entry" headers="d1009109e29" data-title="Type">String</td>
              <td class="entry" headers="d1009109e31" data-title="Description"><span class="ph" id="flowDefinitionDeveloperName"><a name="flowDefinitionDeveloperName"><!-- --></a>Developer name of the flow definition.</span></td>
              <td class="entry" headers="d1009109e33" data-title="Available Version">54.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1009109e27" data-title="Property Name"><samp class="codeph apex_code">flowDefinitionId</samp></td>
              <td class="entry" headers="d1009109e29" data-title="Type">String</td>
              <td class="entry" headers="d1009109e31" data-title="Description"><span class="ph" id="flowDefinitionId"><a name="flowDefinitionId"><!-- --></a>ID of the flow definition.</span></td>
              <td class="entry" headers="d1009109e33" data-title="Available Version">54.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1009109e27" data-title="Property Name"><samp class="codeph apex_code">flowDefinitionName</samp></td>
              <td class="entry" headers="d1009109e29" data-title="Type">String</td>
              <td class="entry" headers="d1009109e31" data-title="Description"><span class="ph" id="flowDefinitionName"><a name="flowDefinitionName"><!-- --></a>Name of the flow definition.</span></td>
              <td class="entry" headers="d1009109e33" data-title="Available Version">54.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1009109e27" data-title="Property Name"><samp class="codeph apex_code">id</samp></td>
              <td class="entry" headers="d1009109e29" data-title="Type">String</td>
              <td class="entry" headers="d1009109e31" data-title="Description"><span class="ph" id="id"><a name="id"><!-- --></a>ID of the orchestration instance.</span></td>
              <td class="entry" headers="d1009109e33" data-title="Available Version">54.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1009109e27" data-title="Property Name"><samp class="codeph apex_code">interviewId</samp></td>
              <td class="entry" headers="d1009109e29" data-title="Type">String</td>
              <td class="entry" headers="d1009109e31" data-title="Description"><span class="ph" id="interviewId"><a name="interviewId"><!-- --></a>ID of the interview to resume.</span></td>
              <td class="entry" headers="d1009109e33" data-title="Available Version">54.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1009109e27" data-title="Property Name"><samp class="codeph apex_code">stageInstances</samp></td>
              <td class="entry" headers="d1009109e29" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<samp class="codeph apex_code"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_flow_orchestration_stage_instance.htm" title="Orchestration stage instance.">ConnectApi.​OrchestrationStage​Instance</a></samp>&gt;
              </td>
              <td class="entry" headers="d1009109e31" data-title="Description"><span class="ph" id="stageInstances"><a name="stageInstances"><!-- --></a>Orchestration stage instances.</span></td>
              <td class="entry" headers="d1009109e33" data-title="Available Version">54.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1009109e27" data-title="Property Name"><samp class="codeph apex_code">status</samp></td>
              <td class="entry" headers="d1009109e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#OrchestrationInstanceStatusEnum"><samp class="codeph apex_code">ConnectApi.​Orchestration​Status</samp></a></td>
              <td class="entry" headers="d1009109e31" data-title="Description">Status of the orchestration instance.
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
              <td class="entry" headers="d1009109e33" data-title="Available Version">54.0</td>
            </tr>
          </tbody>
        </table>

#### See Also

- [ConnectApi.OrchestrationInstanceCollection](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_flow_orchestration_instance_collection.htm "Collection of orchestration instances.")
- [getOrchestrationInstanceCollection(relatedRecordId)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_Orchestration_static_methods.htm#apex_ConnectAPI_Orchestration_getOrchestrationInstanceCollection_1 "Get orchestration instances associated with a Salesforce record that’s configured as a context record for orchestration interactive steps.")
- [getOrchestrationInstanceCollection(relatedRecordId, relatedOrchestrationId)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_Orchestration_static_methods.htm#apex_ConnectAPI_Orchestration_getOrchestrationInstanceCollection_2 "Get orchestration instances associated with either a Salesforce record or an orchestration that’s configured as context for orchestration interactive steps.")