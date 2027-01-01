---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b175ff7e36da2d0e4e8cc911e3d67855e6b252f4c1d25d8e26ea0da42441604
title: Configure Highlight-to-Ask on Your Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/support_context_aware_quick_chat_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.support_context_aware_quick_chat_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bece75f1b95ec5a8128e18517f7eae8b459edd2ff8d7b9a661edb58009c8807f
description: To let users ask Agentforce questions about highlighted text in knowledge articles, configure the Context-Aware Quick Chat Lightning Web Component on your Experience Cloud site. Passing context makes sure your users get in-context questions powered by an Agentforce Service agent. The Agentforce Service agent provides immediate, relevant answers without leaving the page.
products:
  - Experiences
release: "264"
---
# Configure Highlight-to-Ask on Your Experience Cloud Site

To let users ask Agentforce questions about highlighted text in knowledge articles, configure the Context-Aware Quick Chat Lightning Web Component on your Experience Cloud site. Passing context makes sure your users get in-context questions powered by an Agentforce Service agent. The Agentforce Service agent provides immediate, relevant answers without leaving the page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Aura and LWR Experience Cloud Sites</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Chat with the Einstein for Service, Einstein Platform, Community, Community Plus, or Agentforce Service Agent add-on</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions. Access to some standard agent actions requires <a href="https://www.salesforce.com/agentforce/pricing/" target="_blank">additional add-on licenses</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d60870e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60870e78 ">To create an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60870e78 ">Create and Set Up Experiences AND View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60870e78 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60870e78 ">Create and Set Up Experiences AND View Setup and Configuration AND be a member of the
              site OR View Setup and Configuration AND be a member of the site AND have appropriate
              role-based site access</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60870e78 ">To create and manage Agentforce Service agents: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60870e78 ">Create and Set Up Experiences AND View Setup and Configuration AND be a member of the
              site OR View Setup and Configuration AND be a member of the site AND have appropriate <a href="https://help.salesforce.com/s/articleView?id=experience.networks_access_control_overview.htm&amp;language=en_US&amp;type=5" target="_blank">role-based site access </a></td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60870e78 ">To enable digital experiences:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60870e78 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60870e78 ">To set up this Enhanced Chat:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60870e78 ">Customize Application AND Modify Metadata Through Metadata API Function</td>

          </tr>
        </tbody>
      </table>

Before configuring this component, make sure you have completed the necessary setup steps for Enhanced Chat, the Agentforce Service agent type, and context passing.

- Set Up an Enhanced Chat Channel. See [Quickly Set Up Enhanced Chat for Testing](https://help.salesforce.com/s/articleView?id=service.miaw_setup_stages.htm&language=en_US&type=5) or [Create Your First Enhanced Chat Channel and Deployment](https://help.salesforce.com/s/articleView?id=service.miaw_quick_start.htm&type=5&language=en_US).
- Configure the Agentforce Service agent. See: Set Up Your Agent Deploy the Context Passing Framework.
- Deploy the Context Passing Framework.
- Access to Service Starter components in your component palette.

To configure Quick Chat, make your site more interactive. This lets you ask contextual questions without leaving the page. The component connects to your configured Agentforce Service agent to provide AI-powered, relevant answers. You can set the Lightning Web Component (LWC) properties to align with your site’s needs.

A key feature of this component is its unique display configurations:

- Middle: A modal window that appears in the center of the page.
- Side: A panel that slides out from the side of the page.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_important.png)

Important Your site can use either the Context-Aware Quick Chat component or Enhanced Chat component, but you can't use both on the same site. The unique display modes and the highlight-to-ask feature are exclusive to the Context-Aware Quick Chat component.

1. From Setup, in the Quick Find box, enter Digital Experiences , and then select **All Sites**.
2. Click **Builder** next to your site.
3. In the Components panel, search for and drag the **Context-Aware Quick Chat** component onto your page layout.
    
    For a persistent experience, add this to your site's template, for example the footer.
4. Select the **Context-Aware Quick Chat** component on the page to open its property editor.
5. Set the Display Mode to either **Middle** or **Side**.
6. Enter the text for the Ask a Question Label.
7. Provide a Default Prompt to appear in the text input field.
8. Select or deselect the **Enable Text Highlighting** checkbox to control the feature.
9. Use preview mode to test the functionality.
10. Publish your site.