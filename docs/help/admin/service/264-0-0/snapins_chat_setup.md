---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91a2a848941c403f2f8e2687ed39532c69bb5171a0f62f2e76b8e79619573188
title: Set Up Your Embedded Chat Window
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/snapins_chat_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.snapins_chat_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81bfabfc60a40ec5f5b472b0bef371931987cddab8b3eee876937e70b9a9b23a
description: Ensure that your org meets the following prerequisites before setting up Embedded Chat. Follow these steps to configure the embedded chat window and add to your web pages.
products:
  - Service Cloud
release: "264"
---
# Set Up Your Embedded Chat Window

Ensure that your org meets the following prerequisites before setting up Embedded Chat. Follow these steps to configure the embedded chat window and add to your web pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38546e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38546e58 ">To set up Embedded Chat:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38546e58 ">Customize Application AND Modify Metadata</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38546e58 ">To create, update, or delete deployments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38546e58 ">Customize Application AND Modify Metadata</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_important.png)

Important

Legacy Chat will be retired on February 14, 2026. To avoid service interruptions to your end users, switch to enhanced Chat (formerly Messaging for In-App and Web). Enhanced Chat offers many of the legacy Chat [features that you love](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&language=en_US) plus asynchronous conversations that can be picked back up at any time. Learn about migrating in [Help](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&type=5&language=en_US) and [Trailhead](https://trailhead.salesforce.com/content/learn/modules/migrating-from-legacy-chat-to-enhanced-chat).

To set up Embedded Chat, your org must meet these prerequisites:

- Lightning Experience must be enabled to set up Embedded Service
- Service Cloud license if you have Performance or Unlimited editions
- Digital Engagement license if you have Enterprise Edition. If you’re on Performance, Unlimited, or Developer editions and don’t have a Service license, you also need the Digital Engagement License.
- [Chat must be enabled](https://help.salesforce.com/s/articleView?id=service.live_agent_enable.htm&type=5&language=en_US) in your org
- A Chat button and a Chat deployment must be set up and available in your org
- An [Experience Builder site](https://help.salesforce.com/s/articleView?id=experience.networks_overview.htm&type=5&language=en_US) (preferable) or a Salesforce site must be set up on your org and available for guest user access
- Ensure your browsers are supported for Embedded Chat. We support the same browsers as Experience Builder sites. See [Supported Browsers for Experience Cloud Sites](https://help.salesforce.com/articleView?id=networks_communities_browser_support.htm&language=en_US) for more information.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_note.png)

Note Administrators must use Lightning Experience to access the Embedded Service setup pages. However, other users in the org aren’t required to have access to or use Lightning Experience with Embedded Chat.

To set up Embedded Chat, follow these steps:

1. **[Create an Embedded Service Deployment](https://help.salesforce.com/s/articleView?id=service.snapins_create_deployment.htm&release=264.0.0&type=5)**  
    Create an Embedded Service deployment for each embedded chat window that you’re using.
2. **[Specify Your Chat Window’s Settings](https://help.salesforce.com/s/articleView?id=service.snapins_chat_live_agent_setup.htm&release=264.0.0&type=5)**  
    Select your chat deployment and chat button. Customize the pre-chat form and offline support form. Select custom Lightning components. Set chat images, dimensions, and labels. Learn about available Chat features in Embedded Chat.
3. **[Customize the General Branding for Your Chat Window](https://help.salesforce.com/s/articleView?id=service.snapins_chat_branding.htm&release=264.0.0&type=5)**  
    Select the colors and font used in your chat window to reflect your company’s brand identity.
4. **[Add Your Embedded Chat to a Website](https://help.salesforce.com/s/articleView?id=service.snapins_chat_get_code.htm&release=264.0.0&type=5)**  
    Salesforce generates a unique Embedded Service code snippet from the information you provide during setup. Copy and paste the code snippet to include chat on your web pages. Add the optional meta tag code snippet to improve performance for both mobile and desktop.
5. **[Add Your Chat Window to an Experience Site](https://help.salesforce.com/s/articleView?id=service.snapins_chat_communities.htm&release=264.0.0&type=5)**  
    Use the Embedded Service component to add your chat window to an Experience Builder site. Create a snippet settings file to use snippet-only settings with your site’s chat window.