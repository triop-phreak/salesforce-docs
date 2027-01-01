---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eef2ca04e26c91bd9ae2047ca18d2d2e14137200d0a87105c6bdd52e51e1d672
title: Configure the Provider Network Search Subagent and Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_pcc_configure_the_provider_network_search_subagent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_configure_the_provider_network_search_subagent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31638416ae884a9c9c53e9399bad6dd428f4153ded42831bd02e12057030e49a
description: To support provider network query processes, review, configure, and add subagents and actions to your payer contact center agent.
products:
  - Health
release: "264"
---
# Configure the Provider Network Search Subagent and Actions

To support provider network query processes, review, configure, and add subagents and actions to your payer contact center agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Health Cloud and Agentforce Employee Agent add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d79893e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79893e71 ">To manage subagents and actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79893e71 ">Manage AI Agents AND <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;language=en_US&amp;type=5" target="_blank">the required permissions for your agent type</a></td>

          </tr>
        </tbody>
      </table>

1. From the Agents list in the Agentforce Studio app, open the agent you use for your contact center.
2. From the Explorer panel, select **Subagents**.
3. From the list of subagents, select the **Provider Network Search** subagent, and then select **This Subagent's Actions**.
4. Verify that the Get Provider NPI, Execute Generic EMR Request, and Generate Provider Directory Search Payload actions are active and associated with the Provider Network Search subagent.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_tip.png)
    
    Tip
    
    The Execute Generic EMR Request action might be named Query EMR Or Execute Generic EMR Request in your org.