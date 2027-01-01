---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1823a1656b14a087ebb2b51df2453d50eee2dab774f6b0fb0f0082d1ad62266
title: Add Agentic Capabilities to an Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/agentic_portal_not_agentic_yet.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.agentic_portal_not_agentic_yet.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc0062059bf7f0273017c625c9464151ddc872698ccabe2d46251b51c586a15e
description: Add the components, themes, and agentic capabilities to a site that doesn't have an Agentic Portal.
products:
  - Experiences
release: "264"
---
# Add Agentic Capabilities to an Experience Cloud Site

Add the components, themes, and agentic capabilities to a site that doesn't have an Agentic Portal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Aura and LWR Experience Cloud Sites</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Chat with the Einstein for Service, Einstein Platform, Community, Community Plus, or Agentforce for Service add-on</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions. Access to some standard agent actions requires additional add-on licenses.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d79257e70">User Permissions Needed</th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d79257e76">Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d79257e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d79257e70 d79257e76 ">Add components, themes, and agentic capabilities</td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79257e70 d79257e79 ">Manage Experience Cloud Sites AND Manage Agentforce</td>

          </tr>
        </tbody>
      </table>

To use personalization, turn on Data Cloud. See [Prerequisites and Licenses for Agentic Portal Setup](https://help.salesforce.com/s/articleView?id=experience.agentic_portal_prereqs.htm&release=264.0.0&type=5 "Before you run the wizard, confirm your edition, add-on licenses, org access permission, and the Setup features it depends on.").

After you click Continue on the Get Started step, the Review and Publish step opens with a blank preview of your site and a sidebar. The wizard doesn't add anything to the site until you choose it.

1. In the blank preview, add the components you want, such as Greeting, Sidebar, and Suggestion Themes, and edit the content of each.
    
    If you remove a component, its content options are disabled.
2. In the Review and Publish sidebar, expand **Inputs**. Select where Suggestion Themes appear, and select the profile that's available for your site.
3. Expand **Intelligence**, and then expand **Agentic Capabilities**. For the Embedded Service Deployment, Enhanced Chat, and Agentforce Orchestrator, select an existing record or add a new one. For an agent, select an existing agent or create one.
    
    For how these choices connect, see [How Enhanced Chat Auto-Provisions with Your Agentic Portal](https://help.salesforce.com/s/articleView?id=experience.agentic_portal_enhanced_chat.htm&release=264.0.0&type=5 "When you publish, the wizard creates the Enhanced Chat records the portal needs, so you don't configure them separately.").
4. Under Personalization, select a **Data Graph** and a **Greeting Prompt Template**.