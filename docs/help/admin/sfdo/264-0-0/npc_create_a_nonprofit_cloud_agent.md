---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b873d67878f946e12d822ee233201c8b20433143181a0871c89a338e31d0c9e
title: Create a Nonprofit Cloud Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npc_create_a_nonprofit_cloud_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npc_create_a_nonprofit_cloud_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d68b2e30ca6338ac96106f22257d74d2c88ebc4e3989e4099979ba66bcff921
description: Create your Nonprofit Cloud agent using the Agentforce Employee Agent template. Then, customize your agent’s messages and tone. Finally, test, activate, and assign your agent to users.
products:
  - Nonprofit
release: "264"
---
# Create a Nonprofit Cloud Agent

Create your Nonprofit Cloud agent using the Agentforce Employee Agent template. Then, customize your agent’s messages and tone. Finally, test, activate, and assign your agent to users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Nonprofit Cloud and Einstein for Nonprofits licenses enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4401e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4401e71 ">To create an agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4401e71 ">
              <p>Manage AI Agents AND the required permissions for your agent type</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize
                Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. [Create an agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&type=5&language=en_US).
    
    Identify the required template in the documentation for the specific agent.
2. [Define system messages](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_system_messages.htm&language=en_US), such as welcome and error messages.
3. [Update language settings](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_tone.htm&language=en_US) to set the tone for your agent.
4. [Add subagents](https://help.salesforce.com/s/articleView?id=ai.agent_parent_configure.htm&language=en_US) to your agent.
    
    Templates that are designed for a specific agent already include the necessary topics.
5. [Test your agent](https://help.salesforce.com/s/articleView?id=ai.agent_testing_center.htm&language=en_US) to make sure that it will perform reliably for your users.
6. [Activate your agent](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&language=en_US) to make it available to users.
7. [Assign users](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm&language=en_US) to your agent.

SEE ALSO:

- [Nonprofit Cloud Agents](https://help.salesforce.com/s/articleView?id=sfdo.npc_agents.htm&release=264.0.0&type=5 "Learn about the Agentforce agents that are available for fundraising, volunteer management, and program management.")
- [Agentforce for Program and Case Management](https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_agentforce.htm&language=en_US)
- [Volunteer Management Agent (Beta)](https://help.salesforce.com/s/articleView?id=sfdo.volunteer_mgmt_agent.htm&release=264.0.0&type=5 "Efficiently manage volunteer shifts and initiatives, reducing administrative tasks and improving engagement. Access the Shift Capacity and Coverage topic in the Agent Builder to identify unfilled shifts and find suitable volunteers to fill them.")