---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7adae131836dfe87f4ea487ff6a409b7787a1d06c0c23472d3ab1f83feebcb6c
title: Set Up Agentforce for Quote Recipients Grouping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_set_up_agentforce_for_quote_recipients_grouping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_set_up_agentforce_for_quote_recipients_grouping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 409ae38a3a70d12e5071041666a944a9dabf784d093a96a5eda18ef06cf095ff
description: To give sales reps and other users access to powerful generative AI features for creating recipient groups, admins must set up Einstein and Agentforce. Sales reps work with the standard Agentforce subagent provided in Communications Cloud. Admins can also control user access to individual Agentforce Employee Agents (AEA) using permission sets.
products:
  - Communications
release: "264"
---
# Set Up Agentforce for Quote Recipients Grouping

To give sales reps and other users access to powerful generative AI features for creating recipient groups, admins must set up Einstein and Agentforce. Sales reps work with the standard Agentforce subagent provided in Communications Cloud. Admins can also control user access to individual Agentforce Employee Agents (AEA) using permission sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Communications add-on</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d115080e75">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d115080e75 ">To set up Agentforce:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d115080e75 ">
                <p>Manage AI Agents AND the admin user permission for the agent type that you want to
                  create</p>
                <p>OR</p>
                <p style="margin-bottom:0;">Customize Application</p>
              </td>

            </tr>
          </tbody>
        </table>

1. [Assign Permission Set to Users](https://help.salesforce.com/s/articleView?id=ind.comms_set_up_agentforce_for_quote_recipients_grouping.htm&release=264.0.0&type=5 "Give your users access to the Agentforce for creating recipient groups by assigning them permission sets. With these permission sets, users enable Agentforce and use ‌this feature.").
2. [Enable Einstein for Communications](https://help.salesforce.com/s/articleView?id=ind.comms_enable_einstein_for_communications_and_service_console.htm&language=en_US).
3. [Create an agent with Agentforce Employee Agent type](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&language=en_US).
4. [Add the Group Quote Recipients subagent to your Agent from the Asset Library](https://help.salesforce.com/s/articleView?id=ai.copilot_topics_add_standard.htm&language=en_US).
5. Activate your agent.
6. Assign the Agentforce Employee Agent to the user.
    
    See [Give Users Agent Access Using Permission Sets](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm&language=en_US).

## Assign Permission Set to Users for Quote Recipients Grouping with Agentforce

Give your users access to the Agentforce for creating recipient groups by assigning them permission sets. With these permission sets, users enable Agentforce and use ‌this feature.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Communications add-on</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d115080e241">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d115080e241 ">To assign permission sets to users:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d115080e241 ">Manage Profiles and Permission Sets</td>

              </tr>
            </tbody>
          </table>

1. From Setup, in the Quick Find box, enter Users and select it.
2. Open the admin user from the list.
3. Go to Permissions Set Assignments, and click **Edit Assignments**.
4. Enable these permission sets.
    
    - Agentforce Service Agent Configuration
    - Agentforce Default Admin
    - Prompt Template Manager/User
    - Einstein for Communications
5. Save your changes.