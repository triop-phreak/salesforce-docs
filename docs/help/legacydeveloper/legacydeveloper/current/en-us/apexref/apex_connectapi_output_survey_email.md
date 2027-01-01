---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 7ec8771cf857a6f9398c31073f84d361538987c559a783533decc7cdd9f40981
title: ConnectApi.SurveyInvitationEmailOutput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_survey_email.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_survey_email.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43fbba4390a533fc7c3ec234fd2c6bd1ee1e37bf9c668984a7a976f7db39775d
description: Survey invitation email.
---
# ConnectApi.SurveyInvitationEmailOutput

Survey invitation email.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1236648e27">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d1236648e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d1236648e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d1236648e33">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1236648e27" data-title="Property Name"><samp class="codeph apex_code">errorCode</samp></td>
              <td class="entry" headers="d1236648e29" data-title="Type">Integer</td>
              <td class="entry" headers="d1236648e31" data-title="Description"><span class="ph" id="errorCode"><a name="errorCode"><!-- --></a>Error code for the failed call.</span></td>
              <td class="entry" headers="d1236648e33" data-title="Available Version">50.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1236648e27" data-title="Property Name"><samp class="codeph apex_code">errorMessage</samp></td>
              <td class="entry" headers="d1236648e29" data-title="Type">String</td>
              <td class="entry" headers="d1236648e31" data-title="Description"><span class="ph" id="errorMessage"><a name="errorMessage"><!-- --></a>Details explaining why the call failed.</span></td>
              <td class="entry" headers="d1236648e33" data-title="Available Version">50.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1236648e27" data-title="Property Name"><samp class="codeph apex_code">status</samp></td>
              <td class="entry" headers="d1236648e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#SurveyEmailStatusEnum"><samp class="codeph apex_code">ConnectApi.​SurveyEmailStatus​Enum</samp></a></td>
              <td class="entry" headers="d1236648e31" data-title="Description">Status of a survey invitation email. Values
                are:<ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph apex_code">Failed</samp>—The survey invitation email wasn't sent.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">Queued</samp>—The survey invitation email is queued for sending.
                  </li>
                </ul>
              </td>
              <td class="entry" headers="d1236648e33" data-title="Available Version">50.0</td>
            </tr>
          </tbody>
        </table>