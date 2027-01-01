---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9c349ba5502e9df2a2b022e8dbf5e3e55451500abe59352754c29152a15f54a
title: Walk Through the Agentic Portal Setup Wizard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/agentic_portal_walk_through_wizard.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.agentic_portal_walk_through_wizard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3963021c1558d62fc6a2796e88802a29458c2e856f87bf21a57a51ae7833708a
description: Move through each part of the wizard to set up the site, agent, and chat for your Agentic Portal in one place.
products:
  - Experiences
release: "264"
---
# Walk Through the Agentic Portal Setup Wizard

Move through each part of the wizard to set up the site, agent, and chat for your Agentic Portal in one place.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Aura and LWR Experience Cloud Sites</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Chat with the Einstein for Service, Einstein Platform, Community, Community Plus, or Agentforce for Service add-on</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions. Access to some standard agent actions requires additional add-on licenses.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31524e70">User Permissions Needed</th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31524e76">Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31524e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d31524e70 d31524e76 ">Open the Agentic Portals tile on Salesforce Go</td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31524e70 d31524e79 ">SelfServiceConcierge org access permission</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d31524e70 d31524e76 ">Launch the wizard and create the site, agent, and Enhanced Chat channel</td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31524e70 d31524e79 ">Customize Application OR Manage Experience Cloud Sites</td>

          </tr>
        </tbody>
      </table>

Make sure your org meets the requirements in [Prerequisites and Licenses for Agentic Portal Setup](https://help.salesforce.com/s/articleView?id=experience.agentic_portal_prereqs.htm&release=264.0.0&type=5 "Before you run the wizard, confirm your edition, add-on licenses, org access permission, and the Setup features it depends on.").

One Set Up Agentic Portal button serves both paths, creating a new portal and upgrading an existing one. The wizard shows a preview as you work. When you publish, it creates the records that the portal needs. For the full procedure for each path, see [Set Up an Agentic Portal with a Guided Wizard](https://help.salesforce.com/s/articleView?id=experience.agentic_portal_wizard_setup.htm&release=264.0.0&type=5 "Create an Agentic Portal so customers can resolve questions through a conversation with an Agentforce Service Agent instead of contacting support.") and [Upgrade an Existing Portal to an Agentic Portal](https://help.salesforce.com/s/articleView?id=experience.agentic_portal_upgrade.htm&release=264.0.0&type=5 "Add the agentic experience to an Experience Cloud site, whether or not the site is already an Agentic Portal, so customers can resolve questions through a conversation.").

![Set up agentic portal](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/set_up_agentic_portal.png)

1. From the App Launcher, open **Salesforce Go**. On the Agentic Portals tile, click **Set Up Agentic Portal**, and choose your path.
    
    ![set up agentic portal path selection](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/set_up_agentic_portal_path_selection.png)
2. To create a portal, click **Create a New Portal**. Enter a name, select an industry, and select a portal type. To allow visitors without sign-in, turn on **Enable for Guest Users**.
3. To upgrade a site, click **Upgrade an Existing Portal**, and select the site.
    
    If the portal is already set up, the tile shows Manage instead.
4. Expand **Branding**, and upload your logo.
    
    On an upgrade, Branding is locked because the portal inherits it from the existing site.
5. Edit the portal headline.
    
    The headline is static text. When personalization is on, logged-in users see a personalized greeting instead.
6. Turn on the components you want.
    
    On an upgrade, the wizard preselects the components it detects on the site.
7. Expand **Suggestion Themes**. Add a theme, select where it appears, select a profile type, and add at least one suggested prompt.
    
    You can add up to 5 themes and up to 5 prompts per theme.
8. Set up **Agentic Capabilities**, **Personalization**, and **Search Recommendations**.
    
    You need an agent to publish. For Agentic Capabilities, you can select an existing record or add a new one.
9. Check the preview, and click **Publish**. In the "Ready to publish your portal?" dialog, click **Publish**.
    
    To make more changes, click **Keep Editing**.

The wizard shows build progress, and then the "Your site is live!" screen.