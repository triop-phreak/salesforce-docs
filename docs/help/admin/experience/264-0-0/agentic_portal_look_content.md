---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 41197ea17bcf9475e211f104c8ed2703d1db183ca195f863e1c5f291fad5c245
title: Configure the Look and Content
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/agentic_portal_look_content.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.agentic_portal_look_content.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ffe1963833da59cd692dbfbe8a9c297ab2fd880a1b53aba2504018255697947e
description: Set the branding, headline, components, and suggestion themes that customers see on your portal.
products:
  - Experiences
release: "264"
---
# Configure the Look and Content

Set the branding, headline, components, and suggestion themes that customers see on your portal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Aura and LWR Experience Cloud Sites</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Chat with the Einstein for Service, Einstein Platform, Community, Community Plus, or Agentforce for Service add-on</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions. Access to some standard agent actions requires additional add-on licenses.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d69032e70">User Permissions Needed</th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69032e76">Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69032e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d69032e70 d69032e76 ">Configure branding, content, components, and suggestion themes</td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69032e70 d69032e79 ">Manage Experience Cloud Sites</td>

          </tr>
        </tbody>
      </table>

1. In the Review and Publish sidebar, expand **Appearance**, then expand Branding, and upload your logo as a PNG, SVG, JPG, or PDF file.
2. Expand **Content**, and edit the portal headline.
    
    The headline is static text. When personalization is on, logged-in users see a personalized greeting instead. See [How Personalization Works in an Agentic Portal](https://help.salesforce.com/s/articleView?id=experience.agentic_portal_personalization.htm&release=264.0.0&type=5 "Personalization changes what logged-in customers see and what the agent says, based on your Data Cloud data.").
3. Expand **Components**, and turn on the components you want: Prompt Bar, Chat, Greeting, Sidebar, and Suggestion Themes.
4. Expand **Inputs**, then expand Suggestion Themes, and enter a theme name.
    
    1. Select where the theme appears: Home, Side Bar, or both.
    2. Select a profile type.
    3. Add at least one suggested prompt.
    
    You can add up to 5 themes and up to 5 prompts per theme. A profile and at least one prompt are required.

![Suggestion Themes panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/inputs_suggestion_theme.png)