---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 9b2b7324b08c0b0e25139607702ed71871571c4f68ec5cecac39427eeadbb0ca
title: ConnectApi.ConversationApplicationDefinitionDetailRespresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_conversation_application_definition_detail_respresentation.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_conversation_application_definition_detail_respresentation.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 68ed6e8cc6ce2e7d0defdcf254c5264130b5803a4aac718e1036e880ad09da5d
description: Information about the conversation application definition.
---
# ConnectApi.ConversationApplicationDefinitionDetailRespresentation

Information about the conversation application definition.

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d922326e48">Property Name</th>

              <th class="featureTableHeader vertical-align-top " id="d922326e51">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d922326e54">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d922326e57">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d922326e48" data-title="Property Name"><samp class="codeph apex_code">botInfo</samp></td>

              <td class="entry" headers="d922326e51" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_bot_info.htm" title="Information about the bot associated with the conversation application."><samp class="codeph apex_code">ConnectApi.​BotInfo​Representation</samp></a></td>

              <td class="entry" headers="d922326e54" data-title="Description"><span class="ph" id="botInfo"><a name="botInfo"><!-- --></a>Basic information of the bot associated with this conversation
                  application.</span></td>

              <td class="entry" headers="d922326e57" data-title="Available Version">54.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d922326e48" data-title="Property Name"><samp class="codeph apex_code">errorMessage</samp></td>

              <td class="entry" headers="d922326e51" data-title="Type">String</td>

              <td class="entry" headers="d922326e54" data-title="Description"><span class="ph" id="errorMessage"><a name="errorMessage"><!-- --></a>Error message for the failed get operation.</span></td>

              <td class="entry" headers="d922326e57" data-title="Available Version">54.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d922326e48" data-title="Property Name"><samp class="codeph apex_code">integration​​Application</samp></td>

              <td class="entry" headers="d922326e51" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#ConversationApplicationIntegrationTypeEnum"><samp class="codeph nolang">ConnectApi.​Conversation​Application​IntegrationType</samp></a></td>

              <td class="entry" headers="d922326e54" data-title="Description">Conversation application integration types. Values are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph nolang">Api</samp></li>
                  <li class="li"><samp class="codeph nolang">Slack</samp></li>
                </ul>
              </td>

              <td class="entry" headers="d922326e57" data-title="Available Version">54.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d922326e48" data-title="Property Name"><samp class="codeph apex_code">integrationName</samp></td>

              <td class="entry" headers="d922326e51" data-title="Type">String</td>

              <td class="entry" headers="d922326e54" data-title="Description"><span class="ph" id="integrationName"><a name="integrationName"><!-- --></a>Name of the conversation application.</span></td>

              <td class="entry" headers="d922326e57" data-title="Available Version">54.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d922326e48" data-title="Property Name"><samp class="codeph apex_code">isSuccess</samp></td>

              <td class="entry" headers="d922326e51" data-title="Type">Boolean</td>

              <td class="entry" headers="d922326e54" data-title="Description"><span class="ph" id="isSuccess"><a name="isSuccess"><!-- --></a>Success indicator of the get operation.</span></td>

              <td class="entry" headers="d922326e57" data-title="Available Version">54.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d922326e48" data-title="Property Name"><samp class="codeph apex_code">runtimeUrl</samp></td>

              <td class="entry" headers="d922326e51" data-title="Type">String</td>

              <td class="entry" headers="d922326e54" data-title="Description"><span class="ph" id="runtimeUrl"><a name="runtimeUrl"><!-- --></a>Base URL of the bot runtime API.</span></td>

              <td class="entry" headers="d922326e57" data-title="Available Version">54.0</td>

            </tr>

          </tbody>

        </table>