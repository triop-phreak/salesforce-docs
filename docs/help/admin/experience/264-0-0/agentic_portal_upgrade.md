---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46f700b43890124be7a7ba7dfa75d5427d978a3587011171d4ce49d1640b2c2d
title: Upgrade an Existing Portal to an Agentic Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/agentic_portal_upgrade.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.agentic_portal_upgrade.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0abcad5f9a7498fb90629018fb138ba97c37298ad647d0a804e1a9d5e48797f
description: Add the agentic experience to an Experience Cloud site, whether or not the site is already an Agentic Portal, so customers can resolve questions through a conversation.
products:
  - Experiences
release: "264"
---
# Upgrade an Existing Portal to an Agentic Portal

Add the agentic experience to an Experience Cloud site, whether or not the site is already an Agentic Portal, so customers can resolve questions through a conversation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Aura and LWR Experience Cloud Sites</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Chat with the Einstein for Service, Einstein Platform, Community, Community Plus, or Agentforce for Service add-on</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions. Access to some standard agent actions requires additional add-on licenses.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48874e70">User Permissions Needed</th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48874e76">Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48874e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d48874e70 d48874e76 ">Open the Agentic Portals tile on Salesforce Go</td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48874e70 d48874e79 ">SelfServiceConcierge org access permission</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d48874e70 d48874e76 ">Launch the wizard and upgrade a site</td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48874e70 d48874e79 ">Manage Experience Cloud Sites</td>

          </tr>
        </tbody>
      </table>

Make sure your org meets the requirements in [Prerequisites and Licenses for Agentic Portal Setup.](https://help.salesforce.com/s/articleView?id=experience.agentic_portal_prereqs.htm&release=264.0.0&type=5 "Before you run the wizard, confirm your edition, add-on licenses, org access permission, and the Setup features it depends on.")

The steps depend on your site. Complete **Select the Site to Upgrade** first, then the nested task that matches your site, and then **Publish the Upgrade**. In each case, the wizard adds the missing records, such as the Enhanced Chat channel and the Agentforce Orchestrator, when you publish.

An upgraded site keeps its template. If the source site is on Aura, the upgraded portal stays on Aura. If the source site is on LWR, the upgraded portal stays on LWR.

To create a portal from scratch instead, see [Set Up an Agentic Portal with a Guided Wizard](https://help.salesforce.com/s/articleView?id=experience.agentic_portal_wizard_setup.htm&release=264.0.0&type=5 "Create an Agentic Portal so customers can resolve questions through a conversation with an Agentforce Service Agent instead of contacting support.").

- **[Select the Site to Upgrade](https://help.salesforce.com/s/articleView?id=experience.agentic_portal_select_site.htm&release=264.0.0&type=5)**  
    Choose the site that you want to turn into an Agentic Portal.
- **[Review and Update an Existing Agentic Portal](https://help.salesforce.com/s/articleView?id=experience.agentic_portal_already_agentic.htm&release=264.0.0&type=5)**  
    Review what the wizard detected on a site that already has Agentic Portal capability, and change what you need to.
- **[Add Agentic Capabilities to an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.agentic_portal_not_agentic_yet.htm&release=264.0.0&type=5)**  
    Add the components, themes, and agentic capabilities to a site that doesn't have an Agentic Portal.
- **[Publish the Upgrade](https://help.salesforce.com/s/articleView?id=experience.agentic_portal_publish_upgrade.htm&release=264.0.0&type=5)**  
    Publish your site as an Agentic Portal so customers can use it.