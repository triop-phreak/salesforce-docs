---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 004de2989ca60a335414b03d740fcb28e0b0f5fe931b6b61725206456eb7a685
title: Set Up Chat in the Salesforce Console in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/live_agent_set_up_in_salesforce_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.live_agent_set_up_in_salesforce_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 715092db965311bbdb12eab71dcec86464b7d2e9cf5f1bd9d4c5a0772ca018ae
description: After you set up and customize your basic Chat implementation, add it to the Salesforce console so that your agents and supervisors can start using chat to assist customers. Additionally, you can set up some other features in the Salesforce console to create an even more robust chat experience for your agents and your customers.
products:
  - Service Cloud
release: "264"
---
# Set Up Chat in the Salesforce Console in Salesforce Classic

After you set up and customize your basic Chat implementation, add it to the Salesforce console so that your agents and supervisors can start using chat to assist customers. Additionally, you can set up some other features in the Salesforce console to create an even more robust chat experience for your agents and your customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d44648e56">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44648e56 ">To set up Chat:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44648e56 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44648e56 ">To create user profiles or permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44648e56 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_important.png)

Important

Legacy Chat will be retired on February 14, 2026. To avoid service interruptions to your end users, switch to enhanced Chat (formerly Messaging for In-App and Web). Enhanced Chat offers many of the legacy Chat [features that you love](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&language=en_US) plus asynchronous conversations that can be picked back up at any time. Learn about migrating in [Help](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&type=5&language=en_US) and [Trailhead](https://trailhead.salesforce.com/content/learn/modules/migrating-from-legacy-chat-to-enhanced-chat).

- **[Add Chat to the Salesforce Console](https://help.salesforce.com/s/articleView?id=service.live_agent_add_to_salesforce_console.htm&release=264.0.0&type=5)**  
    Adding Chat to the Salesforce console enables agents and supervisors to chat with customers and access other customer service tools in one place.
- **[Set Up Chat Answers from Knowledge Articles](https://help.salesforce.com/s/articleView?id=service.live_agent_set_up_knowledge_chat_answers.htm&release=264.0.0&type=5)**  
    If your organization uses Salesforce Knowledge, you can enable your agents to answer customer questions by using information from your knowledge base. Set up chat answers on articles so that agents can search for articles from Chat in the Salesforce console.
- **[Add the Supervisor Panel to the Salesforce Console](https://help.salesforce.com/s/articleView?id=service.live_agent_add_supervisor_panel_to_salesforce_console.htm&release=264.0.0&type=5)**  
    Add the supervisor panel to the Salesforce console in Salesforce Classic to make your support supervisors’ work easier. That way, supervisors can access information about their agents without having to switch between workspaces.
- **[Add a Lookup Component for Chats Routed with Omni-Channel to the Salesforce Console](https://help.salesforce.com/s/articleView?id=service.live_agent_add_sidebar_lookup_omnirouted.htm&release=264.0.0&type=5)**  
    Provide agents with a sidebar lookup component in their Salesforce console so they can quickly look up or create associated records for chats. This component is only for chats using Omni-Channel routing, and can be used in Salesforce Classic only.

#### See Also

- [Create a Basic Chat Implementation](https://help.salesforce.com/s/articleView?id=service.live_agent_set_up_basic_implementation.htm&release=264.0.0&type=5 "Before you customize Chat, you need to create the basic Chat implementation for your Salesforce org. After you complete the basic setup steps, you’ll have a functioning Chat implementation that your agents can use to chat with customers.")
- [Customize Your Chat Implementation](https://help.salesforce.com/s/articleView?id=service.live_agent_customize_implementation.htm&release=264.0.0&type=5 "After you set up your basic Chat implementation, customize it with solutions that are appropriate for your agents, supervisors, and customers. Chat offers several options for customizing your implementation declaratively, which means that no coding is required.")
- [Set Up a Salesforce Console App in Salesforce Classic](https://help.salesforce.com/s/articleView?id=service.console2_define_app.htm&type=5&language=en_US)