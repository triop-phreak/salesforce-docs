---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 655f57124d264779ec157e8c13cb20b987fe96cb65e5997b49f38d8b503fea64
title: Set Up Messaging Settings for Agentforce Orchestrator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/set_up_messaging_settings_for_agentforce_orchestrator.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.set_up_messaging_settings_for_agentforce_orchestrator.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0316a9c1b19dab88122dab8b0de36bac0e3463e1ff8bc25d996787b66181394
description: Configure a messaging channel to use Agentforce Orchestrator so that conversations from your Experience Cloud site are routed through the orchestrator.
products:
  - Experiences
release: "264"
---
# Set Up Messaging Settings for Agentforce Orchestrator

Configure a messaging channel to use Agentforce Orchestrator so that conversations from your Experience Cloud site are routed through the orchestrator.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Enterprise and Unlimited editions for an additional cost. To purchase, contact your Salesforce account executive.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Aura Experience Cloud sites that use Build Your Own Template</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: LWR Experience Cloud sites that use Build Your Own Template</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25958e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25958e66 ">To Configure Messaging Settings</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25958e66 ">
              <ul>
                <li>Customize Application</li>

              </ul>
              <ul>
                <li> Manage Agentforce Agents</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

In Messaging Settings, the Agentforce Orchestrator is a routing type that applies directly to your existing messaging channel. When you select this routing type, incoming traffic to your Enhanced Chat channel is handed off to your orchestrator configuration.

1. From Setup, in the Quick Find box, enter Messaging Settings, then select **Messaging Settings**.
2. Click **New Channel** or select an existing channel from the list to edit its properties.
3. In the Channel Type dropdown, select **Enhanced Chat**.
4. In the Routing section, click the **Routing Type** dropdown and select **Agentforce Orchestrator**.
5. In the Agentforce Orchestrator lookup field that appears, select the specific orchestrator configuration you created.
6. Save the channel.