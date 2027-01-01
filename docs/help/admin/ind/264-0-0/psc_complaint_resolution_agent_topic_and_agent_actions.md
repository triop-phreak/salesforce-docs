---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ef3de9b8fdea01db261fa6f4e3cf7e99783fa1fda4a57149e0e70884a736cdf
title: Complaint Resolution Subagents and Agent Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_complaint_resolution_agent_topic_and_agent_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_complaint_resolution_agent_topic_and_agent_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8e455c5aa57dfe7460eb4a057d9f1021d8cad2babf0d627ae6679754e0aed52
description: To help you build an agent to assist complaint intake officers, Public Sector Solutions includes a Complaint Resolution subagent, related actions, and underlying flows and prompt templates.
products:
  - Public Sector
release: "264"
---
# Complaint Resolution Subagents and Agent Actions

To help you build an agent to assist complaint intake officers, Public Sector Solutions includes a Complaint Resolution subagent, related actions, and underlying flows and prompt templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

The Complaint Resolution subagent helps complaint intake officers quickly learn about complaints, find similar open complaints against the perpetrators, and form a resolution strategy based on previously-resolved complaints. It also helps them identify possible regulatory code breaches and create regulatory code violations, take compliance assessments, and notify complaint participants about the complaint investigation.

Here’s a quick look at the agent actions included in the subagent, and the related flows and prompt templates that serve as reference actions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;"><strong class="uicontrol">Action</strong></p>
          </td>
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;"><strong class="uicontrol">Reference Action</strong></p>
          </td>
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;"><strong class="uicontrol">Description</strong></p>
          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Summarize Public Complaint</p>
          </td>
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Prompt Template: Summarize Public Complaint</p>
          </td>
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Creates a rich-text summary of a public complaint record. The summary includes an overview of the complaint, the name of the complainant, the resolution priority, key contacts, and a list of missing fields, supporting documents, and recent activities.</p>
          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Automatically Resolve Complaint</p>
          </td>
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Flow: Automatically Resolve Complaint</p>
          </td>
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">If the incident reported in a complaint occurred more than two years ago, asks whether the complaint intake officer wants to resolve the complaint. If the officer says yes, sets the complaint status to Resolved. </p>
          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Find Similar Complaints</p>
          </td>
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Prompt Template: Find Similar Complaints</p>
          </td>
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Finds resolved complaints that are similar to a complaint by matching the keywords in the complaint summary. The prompt template uses a hybrid search retriever as a resource. The retriever takes the keywords from the Complaint Summary field as input and returns a list of Salesforce record IDs of public complaints with a Status that matches Resolved and a Complaint Summary that matches the input keywords.</p>
            <p style="margin-bottom:0;"><strong class="uicontrol">Note</strong>: Make sure that you configure the retriever and update the prompt template to use it as a resource during setup.</p>
          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Find Similar Unresolved Complaints</p>
          </td>
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Prompt Template: Find Similar Unresolved Complaints</p>
          </td>
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Finds unresolved complaints that are similar to a complaint by matching the keywords in the complaint summary. The prompt template uses a hybrid search retriever as a resource. The retriever takes the keywords from the Complaint Summary field as input and returns a list of Salesforce record IDs of public complaints with a Status other than Resolved and a Complaint Summary that matches the input keywords.</p>
            <p style="margin-bottom:0;"><strong class="uicontrol">Note</strong>: Make sure that you configure the retriever and update the prompt template to use it as a resource during setup.</p>
          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Find Similar Complaints Against Perpetrator</p>
          </td>
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Flow: Find Similar Complaints Against Perpetrator</p>
          </td>
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Finds similar complaints that have one or more of the same perpetrators as the public complaint being investigated.</p>
          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Get Relevant Regulatory Codes</p>
          </td>
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Prompt Template: Get Relevant Regulatory Codes</p>
          </td>
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Gets the regulatory codes that the incident reported in a public complaint likely violates.</p>
          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Get Unprocessed Regulatory Codes</p>
          </td>
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Flow: Get Unprocessed Regulatory Codes</p>
          </td>
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Gets the regulatory codes that are relevant to a public complaint for which regulatory code violations don’t exist.</p>
          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Create Regulatory Code Violation for Public Complaint</p>
          </td>
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Flow: Create Regulatory Code Violation for Public Complaint</p>
          </td>
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Creates a regulatory code violation record for the specified regulatory code using the given information. Then, associates the record with the given public complaint.</p>
          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Get Assessment Questions</p>
          </td>
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Flow: Get Assessment Questions for Public Complaint</p>
          </td>
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Gets the assessment questions from an assessment question set that’s relevant to the complaint type.</p>
            <p style="margin-bottom:0;"><strong class="uicontrol">Note</strong>: Make sure that you define the assessment questions and assessment question sets for the complaint types relevant to your agency. </p>
          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Get Assessment Question Text and Response Values</p>
          </td>
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Flow: Get Assessment Question Text and Response Values</p>
          </td>
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Gets the question text and response values for an assessment question. Response values are only available for questions with a predefined set of permitted responses, such as a checkbox or a picklist. </p>
          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Create Assessment for Public Complaint</p>
          </td>
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Flow: Create Assessment for Public Complaint</p>
          </td>
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Creates an assessment record for a public complaint. The assessment captures an intake officer’s responses to the assessment questions for compliance.</p>
          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Create Assessment Question Response</p>
          </td>
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Flow: Create Assessment Question Response</p>
          </td>
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Creates an assessment question response record for an assessment question by using the response text. Then, relates the assessment question response to the assessment for the public complaint. </p>
          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Email Complaint Participant</p>
          </td>
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Flow: Email Complaint Participant</p>
          </td>
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Crafts and sends email to the complainant or a perpetrator using the specified email template. The email notifies the complainant or perpetrator of the complaint investigation.</p>
          </td>
        </tr>
      </tbody>
    </table>

The agent executes some of these actions in a sequence to complete a task for the complaint intake officer. For example, when an officer asks to take an assessment, the agent executes these actions:

1. Create Assessment for Public Complaint: The agent uses this action to create an assessment record for the assessment instance.
2. Get Assessment Questions: The agent uses this action to identify the questions to ask the officer based on the complaint type.
3. Get Assessment Question Text and Response Values: After identifying the questions to ask a complaint intake officer as part of an assessment, the agent uses this action to get the text of the question and any predefined options for the response for each question. Then, the agent shows the question text and response values to the officer.
4. Create Assessment Question Response: When the officer responds to a question, the agent uses this action to create an assessment question response to capture the response.

See the subagent instructions to learn more about how and when the agent executes the actions. The subagent also includes these supporting standard actions.

- Get Record Details
- Identify Record by Name
- Update Record

Review the subagent, actions, flows, and prompt templates for complaint resolution. Use them as a reference to create your own agent artifacts and craft the perfect experience for your complaint intake officers. For example, customize the complaint summary or the conditions under which complaints can be resolved early without a detailed investigation.

#### See Also

- [Agentforce Standard Asset Reference](https://help.salesforce.com/s/articleView?id=ai.copilot_ref.htm&language=en_US)
- [Agents and Data Usage](https://help.salesforce.com/s/articleView?id=ai.agent_data_usage.htm&type=5&language=en_US)