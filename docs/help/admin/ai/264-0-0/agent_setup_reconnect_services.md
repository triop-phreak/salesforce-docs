---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6dcccf5eb08d8ded581033a77235684b1b5efa2983356907844116173aa1863f
title: Reset Your Agents' Connection to Backend Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_setup_reconnect_services.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_setup_reconnect_services.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6213ee2e31f0838087f1915ccdd6e3e3f5bcadd3415b6a2fd23ecdf35b9910e9
description: Use the Reconnect Your Agent to Backend Services setting to reset and restore your org's connection to the backend services that Agentforce requires. Agentforce is enabled for all orgs by default, but if provisioning fails for your org, Salesforce prompts you to reconnect manually. You can also reconnect to resolve unexpected agent behavior.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Reset Your Agents' Connection to Backend Services

Use the Reconnect Your Agent to Backend Services setting to reset and restore your org's connection to the backend services that Agentforce requires. Agentforce is enabled for all orgs by default, but if provisioning fails for your org, Salesforce prompts you to reconnect manually. You can also reconnect to resolve unexpected agent behavior.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d196955e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d196955e78 ">To reconnect agents to backend services:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d196955e78 ">Manage AI Agents AND <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;type=5&amp;language=en_US" target="_blank">the required permissions for your agent
                type</a></td>

          </tr>
        </tbody>
      </table>

Like unplugging a device and plugging it back in, reconnecting can clear up unexpected agent behavior. Try it when:

- Agents that worked normally start failing, and you haven't changed your configuration.
- Starting an agent session in Agentforce Builder, a chat window, or the agent API returns a generic error.
- Agents stop responding after a sandbox refresh.

1. From Setup, in the Quick Find box, enter Einstein Setup, and then select **Einstein Setup**.
2. From the Reconnect Agents to Backend Services setting, click **Reconnect**.
3. Refresh any open windows.