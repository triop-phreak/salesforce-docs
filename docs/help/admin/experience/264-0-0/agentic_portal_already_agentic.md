---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb422d89c68abedb5e6bd9164683a4d86ef5dd0999e722c9be0d3ffef8c10ac6
title: Review and Update an Existing Agentic Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/agentic_portal_already_agentic.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.agentic_portal_already_agentic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7aa1d39a9d08bd075008f746d9338b4a1a1ec0e949b03199289e958d2823983e
description: Review what the wizard detected on a site that already has Agentic Portal capability, and change what you need to.
products:
  - Experiences
release: "264"
---
# Review and Update an Existing Agentic Portal

Review what the wizard detected on a site that already has Agentic Portal capability, and change what you need to.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Aura and LWR Experience Cloud Sites</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Chat with the Einstein for Service, Einstein Platform, Community, Community Plus, or Agentforce for Service add-on</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions. Access to some standard agent actions requires additional add-on licenses.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d72626e70">User Permissions Needed</th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d72626e76">Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d72626e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d72626e70 d72626e76 ">Review and change components, content, and agentic capabilities</td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72626e70 d72626e79 ">Manage Experience Cloud Sites AND Manage Agentforce</td>

          </tr>
        </tbody>
      </table>

After you click Continue on the Get Started step, the Review and Publish step opens with a preview and a sidebar. The wizard detects the components on the site and shows the records attached to it. Branding is locked because the portal inherits it.

1. In the Review and Publish sidebar, expand **Components**, and review the components that the wizard detected.
    
    Under Appearance, Branding is locked. The banner reads: "Branding is inherited from the existing portal and can't be changed here when upgrading."
2. Expand **Content**, and review the portal headline.
    
    The headline is static text. Guest users always see it. Logged-in users see a personalized greeting when personalization and a Data Graph are on. If no personalization data is available, they see the static headline.
3. Expand **Inputs**, and review Suggestion Themes.
4. Expand **Intelligence**, then expand **Agentic Capabilities**, and review the records attached to the site.
    
    1. On the Authenticated tab, review the Embedded Service Deployment, Enhanced Chat, orchestrator, agent, and the Data Graph that's enabled.
    2. On the Guest tab, review the Embedded Service Deployment, Messaging Settings, and Agentforce Orchestrator.
    
    The Guest tab doesn't show Data Graph settings.
5. If search is already on, review your search configuration under Search Recommendations.