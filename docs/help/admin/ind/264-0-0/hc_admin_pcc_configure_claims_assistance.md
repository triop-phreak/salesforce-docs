---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46c21e4aba63a0b7e9b807112602ff3ac0e20aecc45a830c707c87230914c613
title: Configure the Claims Service Assistance Subagent and Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_pcc_configure_claims_assistance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_configure_claims_assistance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b269787ff6cc2ca3037a71be6455ed8b3bc5bec0795cdcfc83c326ac4b64fd5
description: To support claim query processes, review, configure, and add subagents and actions to your payer contact center agent.
products:
  - Health
release: "264"
---
# Configure the Claims Service Assistance Subagent and Actions

To support claim query processes, review, configure, and add subagents and actions to your payer contact center agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Health Cloud and Agentforce Employee Agent add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d167619e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d167619e71 ">To manage subagents and actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d167619e71 ">Manage AI Agents AND <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;language=en_US&amp;type=5" target="_blank">the required permissions for your agent type</a></td>

          </tr>
        </tbody>
      </table>

The Claims Service Assistance subagent answers member and provider claim inquiries. It reads claim data in real time from external zero copy systems and generates claim summaries. To finish adding this subagent to your Payer Contact Center agent, verify that the subagent and its actions are active.

1. From the Agents list in the Agentforce Studio app, open the agent you use for your contact center.
2. From the Explorer panel, select Subagents.
3. From the list of subagents, select the Claims Service Assistance subagent, and then select This Subagent's Actions.
4. Verify that the Find Claims, Find Provider Claims, Find Claim Provider, Generate Claim Summary, Find Claim Clinical, Find Claim Payment, Find Claim Errors And Cases, and Find Provider NPI By Account actions are active and associated with the Claims Service Assistance subagent.

#### See Also

- [Subagents](https://help.salesforce.com/s/articleView?id=ai.agent_topics_parent.htm&language=en_US)
- [Agent Actions](https://help.salesforce.com/s/articleView?id=ai.copilot_actions.htm&language=en_US)