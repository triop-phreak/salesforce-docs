---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1c38aadc3b3f2e9cc06228512c88cbe5b706937e090a7db5eb34b03ab3292ad
title: Add Your Chat Window to an Experience Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/snapins_chat_communities.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.snapins_chat_communities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 554b53f91a0eebcaff30fe8b68c7aef95f8b4a4f093d585df1af28b2b103ce88
description: Use the Embedded Service component to add your chat window to an Experience Builder site. Create a snippet settings file to use snippet-only settings with your site’s chat window.
products:
  - Service Cloud
release: "264"
---
# Add Your Chat Window to an Experience Site

Use the Embedded Service component to add your chat window to an Experience Builder site. Create a snippet settings file to use snippet-only settings with your site’s chat window.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_important.png)

Important

Legacy Chat will be retired on February 14, 2026. To avoid service interruptions to your end users, switch to enhanced Chat (formerly Messaging for In-App and Web). Enhanced Chat offers many of the legacy Chat [features that you love](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&language=en_US) plus asynchronous conversations that can be picked back up at any time. Learn about migrating in [Help](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&type=5&language=en_US) and [Trailhead](https://trailhead.salesforce.com/content/learn/modules/migrating-from-legacy-chat-to-enhanced-chat).

There are some differences to keep in mind when adding your chat window to an Experience site instead of a website:

- Don’t use your Embedded Service code snippet. Use the Embedded Service component.
- To ensure that chat sessions are continued across pages, place the Embedded Service component in your site's template footer.
- Use the settings in the component. What you set in the component overrides what you select in Embedded Service setup.
- To create and automate invitations,[see Add Chat Settings to an Experience Site](https://help.salesforce.com/articleView?id=embedded_chat_communities_code_settings.htm&language=en_US).
- You can’t fill in pre-chat fields for logged-in users via the code snippet. Use the component option, which fills in contact fields (name and email).
- To customize Embedded Chat branding colors in a site, use the settings in the component. Using Embedded Service setup to specify branding colors for Experience sites isn’t supported.
- To ensure end-user session continuity, your web pages must have the same storageDomain and use the same deployments. To share a custom site domain between the site and other pages in the same domain, use the Storage Domain property in the component.
- If you create a sandbox org and copy your chat component from an Experience Builder production environment, set your new deployment to one available only in your sandbox.

To use Embedded Service code snippet settings in your site, use the **Snippet Settings File** field in the component.

1. Create a JavaScript file with your Embedded Chat settings. Refer to the [Embedded Service for Web Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.snapins_web_dev.meta/snapins_web_dev/snapins_web_overview.htm) for more details.
2. Upload the file to your Static Resources. Give the file a name that’s easy to remember and doesn’t include spaces.
3. In your Embedded Service component settings, enter the static resource name (not the file name) in the **Snippet Settings File** field.
4. Save and publish your changes.

- **[Add Chat Code Settings to an Experience Site](https://help.salesforce.com/s/articleView?id=service.embedded_chat_communities_code_settings.htm&release=264.0.0&type=5)**  
    Use the Embedded Service component to add a Code Setting Name to an Experience Cloud site. This step allows you to modify with static resources, including inviting customers to chat.

#### See Also

- [Embedded Chat Experience Component](https://help.salesforce.com/articleView?id=rss_snapins_chat.htm&language=en_US)
- [Customize Chat Window Branding for a Experience Site](https://help.salesforce.com/s/articleView?id=service.embedded_chat_communities_branding.htm&release=264.0.0&type=5 "Select the chat window colors and font to reflect your company’s brand identity on an Experience Cloud site.")