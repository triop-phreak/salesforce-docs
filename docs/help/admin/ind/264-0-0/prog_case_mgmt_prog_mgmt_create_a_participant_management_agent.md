---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1d492e7f725e16d388cd5d347328bc7d2e2464426fb3dce506724d5d55b80a9
title: Create a Participant Management Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_prog_mgmt_create_a_participant_management_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_create_a_participant_management_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f6807578628af1684b466e250403e975200c4fdb5cf29a92c2da8fbe2b503ae
description: Create an Agentforce agent to help case managers and program staff record benefits, prepare notes, create referrals, create tasks, and update goals for participants. Name your agent, define its role, and keep a record of conversations to review agent behavior.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Create a Participant Management Agent

Create an Agentforce agent to help case managers and program staff record benefits, prepare notes, create referrals, create tasks, and update goals for participants. Name your agent, define its role, and keep a record of conversations to review agent behavior.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with an Agentforce or Einstein for Sales, Service, Platform, or Industry add-on license, where Program Management is enabled. Requires each user to have the Agentforce or Einstein add-on to access the actions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3203e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3203e75 ">To create an AI agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3203e75 ">Manage AI Agents OR Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3203e75 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3203e75 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Set up Agentforce in your org.
    - For Nonprofit Cloud, see [Agentforce for Nonprofit Cloud Prerequisites](https://help.salesforce.com/s/articleView?id=sfdo.npc_agentforce_for_nonprofit_cloud_prerequisites.htm&language=en_US).
    - For Education Cloud, see [Set Up Agentforce for Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_agentforce_for_education_cloud.htm&language=en_US).
    - For Public Sector Solutions, see [Agentforce for Public Sector Solutions](https://help.salesforce.com/s/articleView?id=ind.psc_agentforce_for_public_sector_solutions.htm&language=en_US).
2. [Create an agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&language=en_US) from the Participant Management agent template.
3. For Participant Management agents created before the Summer '26 release, to create participant summaries, add the Participant Summary subagent to your agent.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/images/icon_note.png)
    
    Note Only agents built before Summer '26 require this step. Newer agents that use the Participant Management template include this subagent by default.

When you set up your agent, you can [define system messages](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_system_messages.htm&language=en_US) such as welcome and error messages. Here are some examples:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">System Message</td><td class="slds-cell-wrap" style="vertical-align:top;"><kbd>Hi, I’m your helpful Participant Management Agent. I can help you keep records about participants you work with up to date. Try asking me “What else can you do?”. How can I help you today?</kbd></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Error Message</td><td class="slds-cell-wrap" style="vertical-align:top;"><kbd>Something went wrong. Ask your Salesforce admin for help.</kbd></td></tr></tbody></table>

#### See Also

- [Agentforce for Nonprofit Cloud Prerequisites](https://help.salesforce.com/s/articleView?id=sfdo.npc_agentforce_for_nonprofit_cloud_prerequisites.htm&language=en_US)
- [Define System Messages](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_system_messages.htm&language=en_US)
- [Configure Your Agent](https://help.salesforce.com/s/articleView?id=ai.agent_parent_configure.htm&language=en_US)