---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 326214fdf76e1509ff561c2886b54233c1239287e32699fe3591480cd6727fb7
title: Provide Access to Your Pre Visit Planning Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_agent_account_summarization_provide_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_agent_account_summarization_provide_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7c639c6e435ea006d5f39a71d4929c4452d3bcb33ac440cd24eff442e9dbbb3
description: To help users access the Pre Visit Planning agent, create a permission set with agent access enabled, and assign it to the user. Or, provide agent access to your user's current profile.
products:
  - Life Sciences
release: "264"
---
# Provide Access to Your Pre Visit Planning Agent

To help users access the Pre Visit Planning agent, create a permission set with agent access enabled, and assign it to the user. Or, provide agent access to your user's current profile.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud for Customer Engagement Add-on license, Agentforce for Life Sciences Cloud, Flex Credits Metering, Agentforce Employee Agent, Einstein GPT Platform, Einstein GPT Copilot, and Einstein GPT Prompt Builder. Also available with Einstein GPT Trust and Genie Data Platform Starter add-on licenses.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d100873e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100873e66 ">To create permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100873e66 ">Manage Profiles and permission sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100873e66 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100873e66 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

Make sure you assign the Health Cloud Starter, Life Sciences Core, Prompt Template User, and the Access Life Sciences Customer Engagement Agentforce permission sets, along with the persona-specific permission set to your users.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important The permission sets alone don't grant everything that's required to generate a summary. The Generate Healthcare Provider Summary action runs the Generate Account Summary flow, so each user's profile also requires access to run the flow. The summary generates only when the flow can run, even for users who have the permission sets. For a profile that can't generate summaries (for example, a field sales rep profile), make sure that the profile has these settings.

- Access to the Generate Account Summary flow. From Setup, in the Quick Find box, enter Flows, and then select **Flows**. Open the Generate Account Summary flow, and grant flow access to the profile.
- The Run Flows and View Flows permissions. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**. Open the profile, go to the app permissions, and turn on **Run Flows** and **View Flows**.

1. From Setup, in the Quick Find box, enter Profile and then select it.
2. Click **New**, and enter a label and description for the permission set.
    
    The API name is automatically populated.
    
    Alternatively, select the profile assigned to the user.
3. Click **Enabled Agent Access**, and then click **Edit**.
4. Move your agent from the Available Agents list to Enabled Agents list.
5. Save your changes.
    
    In case of new permission sets, assign the permission set to your users.