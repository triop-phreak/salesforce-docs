---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c440fcc07414e30166609d19a595912e9d6739f2c4ff31f1d98825862c38eb38
title: Set Up an Agentic Portal with a Guided Wizard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/agentic_portal_wizard_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.agentic_portal_wizard_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ebd34cfb66dd6a79aa21f7a5ccace7d1ba9d3a0d5a59b513f9ed72bfc6517182
description: Create an Agentic Portal so customers can resolve questions through a conversation with an Agentforce Service Agent instead of contacting support.
products:
  - Experiences
release: "264"
---
# Set Up an Agentic Portal with a Guided Wizard

Create an Agentic Portal so customers can resolve questions through a conversation with an Agentforce Service Agent instead of contacting support.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Aura and LWR Experience Cloud Sites</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Chat with the Einstein for Service, Einstein Platform, Community, Community Plus, or Agentforce for Service add-on</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions. Access to some standard agent actions requires additional add-on licenses.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16649e70">User Permissions Needed</th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16649e76">Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16649e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d16649e70 d16649e76 ">Open the Agentic Portals tile on Salesforce Go</td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16649e70 d16649e79 ">SelfServiceConcierge org access permission</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d16649e70 d16649e76 ">Launch the wizard and create the site, agent, and Enhanced Chat channel</td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16649e70 d16649e79 ">Customize Application OR Manage Experience Cloud Sites</td>

          </tr>
        </tbody>
      </table>

Make sure your org meets the requirements in [Prerequisites and Licenses for Agentic Portal Setup](https://help.salesforce.com/s/articleView?id=experience.agentic_portal_prereqs.htm&release=264.0.0&type=5 "Before you run the wizard, confirm your edition, add-on licenses, org access permission, and the Setup features it depends on.").

The wizard has two steps, Get Started and Review and Publish. You choose the path in Get Started, then configure the portal in the Review and Publish sidebar. The wizard creates the Enhanced Chat channel and the orchestrator when you publish. To add the agentic experience to an existing site instead, see [Upgrade an Existing Portal to an Agentic Portal](https://help.salesforce.com/s/articleView?id=experience.agentic_portal_upgrade.htm&release=264.0.0&type=5 "Add the agentic experience to an Experience Cloud site, whether or not the site is already an Agentic Portal, so customers can resolve questions through a conversation.").

1. From the App Launcher, open **Salesforce Go**.
2. On the Agentic Portals tile, click **Set Up Agentic Portal**.
    
    If the portal is already set up, the tile shows Manage instead.
3. Click **Create a New Portal**.
4. Enter a portal name, and select an industry.
5. To let visitors use the portal without signing in, turn on **Enable for Guest Users**.
6. Under Portal Type, select **Enhanced LWR** or **Aura**, and click **Continue**.
    
    To choose between the two, see [Site Templates for Agentic Portal: Enhanced LWR and Aura](https://help.salesforce.com/s/articleView?id=experience.agentic_portal_site_templates.htm&release=264.0.0&type=5 "Compare the Enhanced LWR and Aura templates to choose the one that fits your Agentic Portal.").
    
    ![Create a New Portal form](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/create_a_new_portal.png)

- **[Configure the Look and Content](https://help.salesforce.com/s/articleView?id=experience.agentic_portal_look_content.htm&release=264.0.0&type=5)**  
    Set the branding, headline, components, and suggestion themes that customers see on your portal.
- **[Configure Agentic Capabilities and Personalization](https://help.salesforce.com/s/articleView?id=experience.agentic_portal_agentic_capabilities.htm&release=264.0.0&type=5)**  
    Connect the chat records, agent, and Data Cloud personalization that power your portal's conversations.
- **[Preview and Publish](https://help.salesforce.com/s/articleView?id=experience.agentic_portal_preview_publish.htm&release=264.0.0&type=5)**  
    Check how your Agentic Portal looks, and then publish it so customers can use it.