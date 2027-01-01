---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d93751fccd52d38ddb919cd522752d3e662feb55a173b17ddeb3e0fd1d0211a3
title: Use the Participant Management Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_prog_mgmt_use_participant_management_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_use_participant_management_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cef5699c84c9f59773e36b00317a2c7ea843f80b698201fe0274cd9a032958c7
description: Assigned users of the Participant Management agent can access the agent from any page in the Nonprofit Cloud CRM.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Use the Participant Management Agent

Assigned users of the Participant Management agent can access the agent from any page in the Nonprofit Cloud CRM.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Nonprofits Add On license, or to the Agentforce 1 Nonprofit Edition, where Program Management is enabled. Requires each user to have the Agentforce or Einstein add-on to access the actions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8393e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8393e75 ">To use Program Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8393e75 ">See <a href="https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Program Management. Then learn about how your product handles permissions and how to assign them.">Program
                Management Editions and Permissions</a></td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8393e75 ">To execute actions in Employee Agent agents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8393e75 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;language=en_US" target="_blank">SEE THIS PAGE FOR DETAILS</a></td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8393e75 ">To run flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8393e75 ">Run Flows</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8393e75 ">To run prompt templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8393e75 ">Prompt Template User permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8393e75 ">To use the Program Management assistive AI features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8393e75 ">Programs Assistive AI</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8393e75 ">To use the Create Referral action:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8393e75 ">Create Referral permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8393e75 ">To use the Create Participant Benefits action:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8393e75 ">Advanced Program Management permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8393e75 ">To use the Get Participant Goal action:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8393e75 ">Advanced Program Management permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8393e75 ">To use the Prepare Participant Notes action:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8393e75 ">Interaction Summary permission set</td>

          </tr>
        </tbody>
      </table>

Requests and prompts that you enter into the Agentforce panel create referrals, update participant goals, create benefit disbursements, create tasks, and prepare notes related to program participants.

1. To open the agent, click the Agentforce (Einstein) icon.
2. Enter a request into the Agentforce panel.
    
     
    | Request Example | Result |
    | --- | --- |
    | Update Nancy Cruz’s goal to find a job to In Progress. | Updates the Goal Assignment record for the mentioned person account |
    | Record 30 minutes of job counseling for Alex Parker. | Creates a Benefit Disbursement record |
    | Remind me to call Jordan Bennett about their housing application on Friday. | Creates a task record |
    | Refer Maria Carter to our emergency housing program. | Creates a referral record |
    | Clean up and create a note for Matthew Ramos. Meeting info: 6/3/25 Central Office 4pm PT; Monthly check-in, 6 months in program, doing well; Working part-time at grocery store, attending job training workshops; Struggling with budgeting, overspending on food and entertainment; Reviewed budget, created revised spending plan; Referred to financial literacy class starting next week; Interested in scholarships for community college. | Formats and organizes the provided notes or meeting summary into a formal structured client note. Creates an Interaction Summary and Interaction Summary after confirmation of satisfaction with the generated note. |
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/images/icon_note.png)
    
    Note Person accounts were not built to work with Nonprofit Success Pack and therefore, are not supported for use with NPSP. If Person Accounts are not already enabled in your org, don't enable them. Once you turn on Person Accounts in your organization, you can't turn the feature off. See NPSP and Person Accounts in [NPSP FAQ](https://help.salesforce.com/s/articleView?id=sfdo.npsp_faq.htm&language=en_US).