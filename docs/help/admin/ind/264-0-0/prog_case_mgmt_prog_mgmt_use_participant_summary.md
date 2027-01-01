---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: afaead93c94a9ba210b275d50a170c3e55fec311e51b4efafed8c261db1d7828
title: Use the Participant Summary Subagent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_prog_mgmt_use_participant_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_use_participant_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8248fe345b23ae28a25b50a08d2c548be3c68710004f16720befd5a8f9ade283
description: Generate a comprehensive overview of a participant and their program engagement to prepare for meetings and review recent activity.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Use the Participant Summary Subagent

Generate a comprehensive overview of a participant and their program engagement to prepare for meetings and review recent activity.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Nonprofits Add On license, or the Agentforce 1 Nonprofit Edition, where Program Management is enabled. Requires each user to have the Agentforce or Einstein add-on to access the actions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14299e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14299e73 ">To use Program Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14299e73 ">See <a href="https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Program Management. Then learn about how your product handles permissions and how to assign them.">Program
                Management Editions and Permissions</a></td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14299e73 ">To run actions in Employee Agents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14299e73 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;language=en_US" target="_blank">SEE THIS PAGE FOR DETAILS</a></td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14299e73 ">To run flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14299e73 ">Run Flows</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14299e73 ">To run prompt templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14299e73 ">Prompt Template User permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14299e73 ">To use the Program Management generative AI features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14299e73 ">Programs Assistive AI permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14299e73 ">To use the Prepare Participant Summary action:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14299e73 ">Advanced Program Management permission set</td>

          </tr>
        </tbody>
      </table>

Case managers and program staff can request a summary at any time. Quickly get up to speed on a participant's recent history, upcoming milestones, and related records without navigating multiple pages.

The Prepare Participant Summary action retrieves data from these objects while generating summaries.

- Account
- Application Form
- Assessment
- Benefit Assignment
- Benefit Disbursement
- Care Barrier
- Care Plan
- Goal Assignment
- Interaction
- Interaction Summary
- Program Enrollment
- Public Complaint
- Record Alert
- Referral
- Task

A comprehensive participant summary includes these sections, subject to data availability.

- Program Summary
- Last Disbursement
- Record Alerts
- Coming Up Next (Goals, Tasks, Application Forms)
- Recent Meeting Notes
- Related Records Recap

You can also request a targeted summary of a specific related record type. After you specify a record type, such as interactions or benefits, the agent generates a shorter, focused summary instead of the full overview.

1. To open the agent, click the Agentforce icon (![Einstein icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/program_case_management/images/Einstein%20icon.jpeg)).
2. Enter a request into the Agentforce panel that includes keywords such as **summarize**, **tell me about**, **overview**, or **how is \[person\] doing**.
    
     
    | Request Example | Result |
    | --- | --- |
    | Summarize Alex Parker's engagement for the last month. | Generates a full summary of Alex Parker's program engagement over the past 30 days, including recent notes, benefit disbursements, and upcoming tasks. |
    | Tell me about Maria Carter. | Generates a full summary of Maria Carter's program engagement over the default time range (90 days). |
    | Give me an overview of Jordan Bennett's interactions. | Generates a targeted summary focused on Jordan Bennett's interaction records. |
    | Summarize what benefits Alex Parker received last week. | Generates a targeted summary of Alex Parker's benefit disbursements from the past week. |
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/images/icon_note.png)
    
    Note When you don't specify a date range, the agent defaults to the last 90 days. To request a different time range, include specific time frames in your request, such as "last 30 days," "last 6 months," or "since March 1."
3. Review the generated summary.

The agent generates a participant summary based on your request and the available data for the specified time range.

Keep these guidelines in mind while using the Participant Summary subagent.

- Include keywords such as **summarize**, **tell me about**, **overview**, or **how is \[person\] doing** in your request to help the agent identify your intent.
- Clear your agent conversation history between participants to avoid confusion while switching context.
- The default data range is 90 days unless your admin has customized it. Specify a different range in your request if needed, such as "last 60 days" or "since January."
- The agent doesn't answer general Salesforce or FAQ-style questions.
- Specific questions about content within records aren’t yet supported. For example, "When did I last talk to Aaron about his resume?" isn’t supported.
- Links to records and citations aren’t included in the summary output.
- If a section has no data for the specified time range, the agent omits that section from the summary.