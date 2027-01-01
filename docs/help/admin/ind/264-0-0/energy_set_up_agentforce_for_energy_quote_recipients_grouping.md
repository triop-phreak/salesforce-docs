---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 854f210ef092349bd5b2fa293fd58d024e7fefe8e146c6b8b69778bfd1449ceb
title: Set Up Agentforce for Energy Quote Recipients Grouping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_set_up_agentforce_for_energy_quote_recipients_grouping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_set_up_agentforce_for_energy_quote_recipients_grouping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2bec28f554db6e91754611ca26fe5b185343181acdb15c1cd9cf079b4c636b60
description: To give sales reps and other users access to powerful generative AI features for creating recipient groups, admins must set up Einstein and Agentforce. Admins can also control user access to individual Agentforce Employee Agents (AEA) using permission sets.
products:
  - Energy and Utilities
release: "264"
---
# Set Up Agentforce for Energy Quote Recipients Grouping

To give sales reps and other users access to powerful generative AI features for creating recipient groups, admins must set up Einstein and Agentforce. Admins can also control user access to individual Agentforce Employee Agents (AEA) using permission sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Energy &amp; Utilities add-on</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d10031e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10031e71 ">To set up Agentforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10031e71 ">
              <p>Manage AI Agents AND the admin user permission for the agent type that you want to
                create</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure that you’ve set up the [Multisite](https://help.salesforce.com/s/articleView?id=ind.ene_set_multisite_features.htm&language=en_US).

1. [Enable Org Settings and Preferences for AI in Energy & Utilities](https://help.salesforce.com/s/articleView?id=ind.energy_enable_org_settings_and_preferences_for_ai_in_energy_utilities.htm&language=en_US).
2. [Assign Prompt Template Manager permission set to the admin.](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US)
3. [Assign these permission sets to the users.](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US)
    
    - Access Agentforce Default Agent
    - Prompt Template User
4. [Create an agent from an Employee Agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&language=en_US&type=5).
5. Commit version and activate your agent.
    
    A permission set is created.
6. Assign created permission set to users.
    1. From Setup, in the Quick Find box, enter Permission, and select **Permission Sets**.
    2. Open the created permission set.
    3. Click **Agent Access** and click **Edit**.
    4. Move the agent name from **Available** to **Enabled**.
    5. Save your changes.
    6. Assign the created permission set to the user.
        
        See [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US).