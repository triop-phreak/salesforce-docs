---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df6677b63b52370056dac648714018b561f31c7e20b8b20cae0ff5b82df1afff
title: Modify Existing Knowledge Creation Prompt Templates for IT Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_einstein_knwldg_tmplts_edit.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_einstein_knwldg_tmplts_edit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aac100d24f61387fc4f80eb868b22ea2f3d560c9f7db5abf36e984716f985ee7
description: Customize the default prompt templates for creating knowledge articles to align with your company's needs. You can modify any part of the template, from the fields it populates to the instructions it gives the large language model (LLM).
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Modify Existing Knowledge Creation Prompt Templates for IT Services

Customize the default prompt templates for creating knowledge articles to align with your company's needs. You can modify any part of the template, from the fields it populates to the instructions it gives the large language model (LLM).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45447e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45447e71 ">To create and manage prompt templates in Prompt Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45447e71 ">Prompt Template Manager permission set</td>

          </tr>
        </tbody>
      </table>

To modify the existing knowledge creation prompt templates (Create Knowledge Articles from Incidents or Create Knowledge Articles from Problems) for IT Services, see [Modify Prompt Templates for IT Service AI Actions](https://help.salesforce.com/s/articleView?id=service.it_srvcs_einstein_modify_prompt_builder.htm&release=264.0.0&type=5 "Customize predefined prompt templates to ensure that IT Service actions reflect your organization's requirements. Create and activate a custom version of a predefined IT Service prompt template to modify its instructions.").

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_example.png)

Example

This example demonstrates how to modify a prompt template to include a new field.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45447e118">Step Sequence</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45447e121">Action</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Step Sequence" class="slds-cell-wrap" style="vertical-align:top;" headers="d45447e118 ">1</td>

                <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d45447e121 ">Create a custom field on the Knowledge object and enter <kbd>Affected
                    System</kbd> in the field label. In the field name, enter
                  <kbd>Affected_System</kbd>.
                </td>

              </tr>
              <tr class="">
                <td data-label="Step Sequence" class="slds-cell-wrap" style="vertical-align:top;" headers="d45447e118 ">2</td>

                <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d45447e121 ">Add the new custom field to the new version of the Create Knowledge Articles from
                  Incidents prompt.</td>

              </tr>
              <tr class="">
                <td data-label="Step Sequence" class="slds-cell-wrap" style="vertical-align:top;" headers="d45447e118 ">3</td>

                <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d45447e121 ">In the JSON format section, Add the field name and a brief description in the JSON
                  format section. For example, <kbd>”Affected_System__c”:”Affected systems due to the
                    issue”,</kbd>.</td>

              </tr>
              <tr class="">
                <td data-label="Step Sequence" class="slds-cell-wrap" style="vertical-align:top;" headers="d45447e118 ">4</td>

                <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d45447e121 ">
                  <p>In the Prompt Instructions section, add instructions for generating data for the
                    Affected Systems field. You can paste this as the instruction:
                  </p>
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>- Specific instructions for generating Affected Systems:
 -Extract sentences that describe the Specific devices, operating systems, departments, or user groups affected by the issue from the INCIDENT related to the DESCRIPTION. Assigned it to 'supporting_evidence' next to 'Affected Systems' field.
 -Summarize the extracted Affected Systems text from above into 2 to 3 sentences. Assign them to the 'Affected System' field.
 -Affected Systems should NOT be a mere repetition of TITLE. Affected System should ONLY contain information about the devices, operating systems, departments, or user groups affected by the issue and not the RESOLUTION.
 -Affected Systems should ONLY include facts from the INCIDENT, NOT speculations or guesses.
 -If no Affected Systems is identified, set "Issue" to "Not enough grounding information to generate content".
</code></pre>
                </td>

              </tr>
              <tr class="">
                <td data-label="Step Sequence" class="slds-cell-wrap" style="vertical-align:top;" headers="d45447e118 ">5</td>

                <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d45447e121 ">In the Grounding Fields section , select the resources for grounding the data. For
                  example, type <kbd>Incident Category:</kbd> and select <span class="menucascade"><strong class="uicontrol">Grounding Record</strong> | <strong class="uicontrol">Category</strong></span> from the Insert Resource menu.</td>

              </tr>
              <tr class="">
                <td data-label="Step Sequence" class="slds-cell-wrap" style="vertical-align:top;" headers="d45447e118 ">6</td>

                <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d45447e121 ">Save and activate the prompt.</td>

              </tr>
            </tbody>
          </table>