---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7cf882dfa7735ad4a5b1b2bc52d6fce0ae0f7f5cf6c0c29be27808a761c4c46d
title: Modify Prompt Templates for IT Service AI Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_einstein_modify_prompt_builder.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_einstein_modify_prompt_builder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52fb04666826f7c178c540db8d33a2b7d9ee697b318f53db008425bc6d8ff94a
description: Customize predefined prompt templates to ensure that IT Service actions reflect your organization's requirements. Create and activate a custom version of a predefined IT Service prompt template to modify its instructions.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Modify Prompt Templates for IT Service AI Actions

Customize predefined prompt templates to ensure that IT Service actions reflect your organization's requirements. Create and activate a custom version of a predefined IT Service prompt template to modify its instructions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52762e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52762e74 ">To create and manage prompt templates in Prompt Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52762e74 ">Prompt Template Manager permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Prompt Builder, and then select **Prompt Builder**.
2. Under All Prompt Templates, select the predefined IT Service prompt template that you want to modify.
3. If the prompt template is active, click **Deactivate**.
4. Click **Save As**, and then select **Save as New Version**.
5. Modify the prompt instructions as needed.
6. Save your changes and activate the template.

## Predefined Prompt Templates for IT Service AI Actions

Review the predefined standard-overridable prompt templates and their purposes.

 
| prompt template name | prompt template description |
| --- | --- |
| Create Change Request from Incident | Analyzes incident data to extract change request attributes for change request record creation. |
| Create Change Request from Problem | Analyzes problem data to extract and structure information needed for change request record creation. |
| Create Problem from Incident | Analyzes incident data to extract and structure information needed for problem record creation. |
| Create Incident from Employee Request | Analyzes an employee help request and extracts structured incident attributes for self-service incident creation. |
| Create Incident from Conversation | Analyzes chat, voice, or email conversation transcripts and extracts structured incident attributes for agent-assisted incident creation. |
| Draft Incident Email for Internal Team | Creates a plain-text email draft for internal team communication based on an incident record. |
| Draft Email Requesting Additional Incident Information from Requester | Creates a plain-text email requesting additional details from the incident requester based on an incident record. |
| Draft Incident Update Email for Requester | Creates a plain-text email update for the incident requester based on an incident record. |
| Filter Tickets | Filters and selects the most relevant tickets based on user intent and use case. Supported entity types are Incident, Case, and ServiceRequest. |
| Check Incident Attributes | Validates the attributes of an incident record, such as impact, category, urgency, and priority, based on incident details, related records, and similar records. |
| Check Problem Attributes | Validates the attributes of a problem record, such as impact, category, urgency, and priority, based on problem details, related records, and similar records. |
| Create Incident Root Cause Summary | Creates a rich text summary of the root cause analysis for an incident based on the incident details, related records, swarm and feed data, knowledge articles, and similar incidents and problems. |
| Create Root Cause Summary For Problem | Creates a rich-text root cause summary for a problem record, based on problem details, associated incidents, and similar problems. |
| Evaluate Problem Requirement For Incident | Evaluates the requirement for a problem based on incident details, related problems, and similar problems, and generates suggestions for the user. |
| Create Resolution Summary for Incident | Creates a resolution summary for an incident based on the incident details, related records, swarm and feed data, knowledge articles, and similar incidents. |
| IT Service Slack Channel Summary | Summarizes the content of an IT Service Slack channel and formats them for use in Slack. |
| Summarize Post Incident Resolution | Creates a rich-text summary of an incident, including the incident's description, subject, category, subcategory, and related SLA and milestones, knowledge articles, and feed and swarm data after the incident is resolved. |
| Create Resolution Summary for Problem | Creates a resolution summary for a problem based on the problem details, related records, swarm and feed data, knowledge articles, and similar problems. |
| Propose Resolution Summary for Incident | Proposes a resolution summary for an incident based on the incident details, related records, swarm and feed data, knowledge articles, and similar incidents. |
| Propose Resolution Summary for Problem | Proposes a resolution summary for a problem based on the problem details, related records, swarm and feed data, knowledge articles, and similar problems. |
| Summarize Change Request | Creates a rich-text summary of a change request record, including the record’s description, subject, category, subcategory, risk assessment details, and related records. |
| Summarize Incident | Creates a rich-text summary of an incident record, including the incident’s description, subject, category, subcategory, and related SLA and milestones, knowledge articles, feed and swarm data. |
| Summarize Problem | Creates a rich-text summary of a problem record, including the problem’s description, subject, category, subcategory, root cause analysis, and related SLA and milestones, knowledge articles, feed and swarm data. |
| Summarize Release | Summarizes a release record for the reviewer to understand its scope, status, timeline, related incidents, and business impact. |
| Summarize Approval For Employee | Generates a summary for an approval work item for the reviewer to understand the context. |
| Summarize Incident For Employee | Summarizes an incident for an employee to help them track the status of the issue they raised. |
| Summarize Open Approvals For Employee | Generates a summary for top 10 open approval work items for a reviewer that require action. |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_example.png)

Example

This example demonstrates how to modify the Create Change Request from Incident prompt template to include a change justification field.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:50%">
                <col style="width:50%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52762e463">Step Sequence</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52762e466">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Step Sequence" class="slds-cell-wrap" style="vertical-align:top;" headers="d52762e463 ">1</td>

                  <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d52762e466 ">Create a custom field on the Change Request object. For the field label, enter
                    <kbd>Change Justification</kbd>. For the field name, enter
                    <kbd>Change_Justification</kbd>.
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Step Sequence" class="slds-cell-wrap" style="vertical-align:top;" headers="d52762e463 ">2</td>

                  <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d52762e466 ">Create a new version of the Create Change Request from Incident prompt template, and
                    add the custom field to the template.</td>

                </tr>
                <tr class="">
                  <td data-label="Step Sequence" class="slds-cell-wrap" style="vertical-align:top;" headers="d52762e463 ">3</td>

                  <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d52762e466 ">In the JSON Format section, add the field API name and a brief description. For
                    example: "<kbd>Change_Justification__c": "Business and operational reasons for
                      implementing the change based on the incident"</kbd>.</td>

                </tr>
                <tr class="">
                  <td data-label="Step Sequence" class="slds-cell-wrap" style="vertical-align:top;" headers="d52762e463 ">4</td>

                  <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d52762e466 ">
                    <p>In the Prompt Instructions section, add instructions for generating the Change
                      Justification field.
                    </p>
                    <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>- Specific instructions for generating Change Justification:
  - Extract statements from the INCIDENT that describe the issue, its business or operational impact, its urgency, and the reason a change is required. Assign the extracted statements to "supporting_evidence" for the "Change Justification" field.
  - Summarize the extracted information in 2 to 3 sentences. Assign the summary to the "Change_Justification__c" field.
  - Change Justification must clearly explain why the change is needed and what incident-related problem it is intended to address.
  - Change Justification must not merely repeat the incident TITLE or DESCRIPTION.
  - Don't include implementation steps, testing instructions, rollback procedures, or unsupported expected outcomes.
  - Include only facts provided in the INCIDENT. Do not add assumptions, speculation, or guessed information.
  - If the incident doesn't contain enough information to justify the change, set "Change_Justification__c" to "Not enough grounding information to generate content".</code></pre>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Step Sequence" class="slds-cell-wrap" style="vertical-align:top;" headers="d52762e463 ">5</td>

                  <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d52762e466 ">In the Grounding Fields section, select the incident resources used to generate the
                    field. For example, enter <kbd>incident description</kbd> and select
                    <strong class="uicontrol">Grounding Record Description</strong> from the Insert Resource menu. You can
                    also add relevant resources such as the incident title, impact, urgency, category, and
                    resolution.
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Step Sequence" class="slds-cell-wrap" style="vertical-align:top;" headers="d52762e463 ">6</td>

                  <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d52762e466 ">Save and activate the prompt.</td>

                </tr>
              </tbody>
            </table>