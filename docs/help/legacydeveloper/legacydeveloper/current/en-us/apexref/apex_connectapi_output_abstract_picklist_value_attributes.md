---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 0432547844ef443b08286d1e33cbd6323b8674caaba11de102033425afc3aad2
title: ConnectApi.AbstractPicklistValueAttributes
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_abstract_picklist_value_attributes.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstract_picklist_value_attributes.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae58ea595d64373bdae181edbc4eb3571af8843954fc5ec1d604ca062ffda679
description: Picklist value attributes.
---
# ConnectApi.AbstractPicklistValueAttributes

Picklist value attributes.

This class is abstract.

Superclass of:

- [ConnectApi.CaseStatusPicklistValueAttributes](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_case_status_picklist_value_attributes.htm "Case status picklist value attributes.")
- [ConnectApi.LeadStatusPicklistValueAttributes](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_lead_status_picklist_value_attributes.htm "Lead status picklist value attributes.")
- [ConnectApi.OpportunityStagePicklistValueAttributes](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_opportunity_stage_picklist_value_attributes.htm "Opportunity stage picklist value attributes.")
- [ConnectApi.WorkStepPicklistValueAttribute](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_work_step_picklist_value_attribute.htm "Work step picklist value attributes.")

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d776370e88">Property Name</th>

              <th class="featureTableHeader vertical-align-top " id="d776370e91">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d776370e94">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d776370e97">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d776370e88" data-title="Property Name">
                <samp class="codeph apex_code">picklistAtrributes​ValueType</samp>
                [sic]
              </td>

              <td class="entry" headers="d776370e91" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#PicklistAttributesValueTypeEnum"><samp class="codeph apex_code">ConnectApi.​PicklistAttributes​ValueType</samp></a></td>

              <td class="entry" headers="d776370e94" data-title="Description">Indicates the type of picklist attribute value. Values are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph apex_code">CaseStatus</samp></li>
                  <li class="li"><samp class="codeph apex_code">LeadStatus</samp></li>
                  <li class="li"><samp class="codeph apex_code">OpportunityStage</samp></li>
                  <li class="li"><samp class="codeph apex_code">Standard</samp></li>
                  <li class="li"><samp class="codeph apex_code">WorkStepStatus</samp></li>
                </ul>
              </td>

              <td class="entry" headers="d776370e97" data-title="Available Version">66.0</td>

            </tr>

          </tbody>

        </table>

#### See Also

- [ConnectApi.PicklistValue](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_picklist_value.htm "Picklist value.")