---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7db8b267ac74cbe44f81474f741bbd24daa6cae6624352302ad166160e5894c0
title: Configure the Prior Authorization Assistance Subagent and Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_pcc_configure_prior_auth_assistance_subagent_and_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_configure_prior_auth_assistance_subagent_and_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1cfe71997a3bdda87cf5db47264811ea9065169608ed85176e76bee7fb6a7b1c
description: To support prior authorization query processes, review, configure, and add subagents and actions to your payer contact center agent.
products:
  - Health
release: "264"
---
# Configure the Prior Authorization Assistance Subagent and Actions

To support prior authorization query processes, review, configure, and add subagents and actions to your payer contact center agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Health Cloud and Agentforce Employee Agent add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d196655e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d196655e69 ">To manage subagents and actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d196655e69 ">Manage AI Agents AND <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;language=en_US&amp;type=5" target="_blank">the required permissions for your agent type</a></td>

          </tr>
        </tbody>
      </table>

1. From the Agents list in the Agentforce Studio app, open the agent you use for your contact center.
2. From the Explorer panel, select **Subagents**.
3. From the list of subagents, select the **Prior Authorization Assistance** subagent, and then select **This Subagent's Actions**.
4. Verify that the Find Member, Fetch Prior Authorization, and Get Prior Authorization Summary actions are active and associated with the Prior Authorization Assistance subagent.

#### See Also

- [Add an Action to a Subagent from the Asset Library](https://help.salesforce.com/s/articleView?id=ai.agent_actions_add_asset_library.htm&language=en_US)