---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ee7a1d05558e22b223b266d1453f32b9ee5b5299f04cf2cf7168346181dba36
title: Create Chat Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/live_agent_create_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.live_agent_create_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60964ae9a4973057277cd9fa04b42efeea04014e645f69dc850476ebe2e81023
description: Before your users can assist customers with chat, you need to assign the users as Chat users. Chat users are support agents and supervisors who have the Salesforce permissions to assist customers with chat.
products:
  - Service Cloud
release: "264"
---
# Create Chat Users

Before your users can assist customers with chat, you need to assign the users as Chat users. Chat users are support agents and supervisors who have the Salesforce permissions to assist customers with chat.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9785e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9785e58 ">To create or edit users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9785e58 ">Manage Internal Users</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9785e58 ">To enable agents to use Chat:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9785e58 ">API Enabled administrative permission</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_important.png)

Important

Legacy Chat will be retired on February 14, 2026. To avoid service interruptions to your end users, switch to enhanced Chat (formerly Messaging for In-App and Web). Enhanced Chat offers many of the legacy Chat [features that you love](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&language=en_US) plus asynchronous conversations that can be picked back up at any time. Learn about migrating in [Help](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&type=5&language=en_US) and [Trailhead](https://trailhead.salesforce.com/content/learn/modules/migrating-from-legacy-chat-to-enhanced-chat).

All Chat users need the API Enabled administrative permission enabled on their associated profile before they can use Chat.

1. From Setup, enter Users in the Quick Find box, then select **Users**.
2. Click **Edit** next to a user’s name.
3. Select Chat User. If you don’t see this checkbox, verify that your support organization has purchased enough Chat feature licenses.
4. Click **Save**.

After creating users, make sure that you assign them a Chat configuration and associate them with the appropriate skills.

- **[Permissions for Chat Support Agents](https://help.salesforce.com/s/articleView?id=service.live_agent_support_agent_permissions.htm&release=264.0.0&type=5)**  
    Enable a few specific permissions for Chat support agents so that they have access to the tools that they need to provide help to customers.
- **[Permissions for Chat Support Supervisors](https://help.salesforce.com/s/articleView?id=service.live_agent_support_supervisor_permissions.htm&release=264.0.0&type=5)**  
    You must enable certain permissions for Chat support supervisors so that they have all the tools they need to monitor agents’ activities and review customers’ information.

#### See Also

- [Create Chat Agent Configurations](https://help.salesforce.com/s/articleView?id=service.live_agent_create_configuration.htm&release=264.0.0&type=5 "Chat agent configurations define the functionality that’s available to your agents and support supervisors. Create configurations to give different capabilities to multiple types of users,")
- [Profiles](https://help.salesforce.com/s/articleView?id=platform.admin_userprofiles.htm&type=5&language=en_US)
- [Create and Assign Chat Skills](https://help.salesforce.com/s/articleView?id=service.live_agent_create_skills.htm&release=264.0.0&type=5 "Skills identify your agents’ areas of expertise. When you assign an agent to a skill, that agent receives chat requests that are related to the agent’s skill areas. You can also enable your supervisors to assign skills to agents. This information applies to Live Agent routing for chats only.")