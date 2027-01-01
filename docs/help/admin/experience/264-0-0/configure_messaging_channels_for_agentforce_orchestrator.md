---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3deb0c3bec57dcf0498cbf2928125c4134442103b65a89fc2f3f1510b430734
title: Configure Messaging Channels for Agentforce Orchestrator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/configure_messaging_channels_for_agentforce_orchestrator.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.configure_messaging_channels_for_agentforce_orchestrator.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2544d97a2d3907ddff4bbc95ff185a3848179fb34035214631f7e2630bad00a
description: Link your agent to specific communication channels to go live. This step makes sure that the Omni-Channel engine routes incoming conversations from your Experience Cloud site to your personalized AI agent and passes necessary site parameters for accurate search and personalization.
products:
  - Experiences
release: "264"
---
# Configure Messaging Channels for Agentforce Orchestrator

Link your agent to specific communication channels to go live. This step makes sure that the Omni-Channel engine routes incoming conversations from your Experience Cloud site to your personalized AI agent and passes necessary site parameters for accurate search and personalization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Enterprise and Unlimited editions for an additional cost. To purchase, contact your Salesforce account executive.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Aura Experience Cloud sites that use Build Your Own Template</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: LWR Experience Cloud sites that use Build Your Own Template</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d94390e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94390e66 ">To Configure Messaging Channels</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94390e66 ">
              <ul>
                <li>Customize Application</li>

              </ul>
              <ul>
                <li>Manage Agentforce Agents </li>

              </ul>
              <ul>
                <li>Create and Set Up Experiences</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Before your begin make sure,

- Your Agentforce Orchestrator configuration is active.

- You have an agent utilizing the External Einstein Agent license.

- An Enhanced Service Deployment (V2) exists for your site

1. From Setup, enter Messaging Settings in the Quick Find box and select **Messaging Settings**.
2. Locate your specific channel and click **Edit**.
3. Scroll to the Omni-Channel Routing section and click **Edit**.
4. Set Routing Type to **Agentforce Service Agent**.
5. Select your agent and verify the Fallback Queue.
6. Click Save.
7. Scroll down to the Parameter Mappings section.
8. Click **New** to map the variables required for your portal's security and search logic.
9. Map your portal’s Network ID or Site ID to the corresponding agent variables.
    
    This makes sure the agent knows it is operating within your specific Experience Cloud site.
10. Use the Custom Parameters section to define any extra data points that the agent should use for personalized responses.
11. Review all settings to make sure the Routing Type shows your agent.
12. Click **Save**.