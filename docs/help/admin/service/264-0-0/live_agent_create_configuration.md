---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3a3aa16d99fe4b9c4bf68975b03977a49c74bfe366cd87e79eac6159ffe4727
title: Create Chat Agent Configurations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/live_agent_create_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.live_agent_create_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22476a2e1e214b5a1f23c5349ff1872826c0e4b2a2cf5d4b4c89415a5e1add9c
description: Chat agent configurations define the functionality that’s available to your agents and support supervisors. Create configurations to give different capabilities to multiple types of users,
products:
  - Service Cloud
release: "264"
---
# Create Chat Agent Configurations

Chat agent configurations define the functionality that’s available to your agents and support supervisors. Create configurations to give different capabilities to multiple types of users,

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18616e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18616e58 ">To create and edit configurations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18616e58 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_important.png)

Important

Legacy Chat will be retired on February 14, 2026. To avoid service interruptions to your end users, switch to enhanced Chat (formerly Messaging for In-App and Web). Enhanced Chat offers many of the legacy Chat [features that you love](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&language=en_US) plus asynchronous conversations that can be picked back up at any time. Learn about migrating in [Help](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&type=5&language=en_US) and [Trailhead](https://trailhead.salesforce.com/content/learn/modules/migrating-from-legacy-chat-to-enhanced-chat).

For efficiency, create profiles and users before you create configurations. That way, you can create a configuration and assign it to users and profiles at the same time.

Chat agent configurations enable you to control your users’ access to certain Chat features. You can create multiple configurations and assign them to different types of users. For example, create a configuration for experienced agents that gives them more permissions than new agents have. Or, create a configuration for support supervisors that gives them the permissions that they need to monitor their employees.

1. From Setup, enter Chat Agent Configurations in the Quick Find box, then select **Chat Agent Configurations**.
2. Click **New**.
3. Choose the [settings](https://help.salesforce.com/s/articleView?id=service.live_agent_configuration_settings.htm&release=264.0.0&type=5 "Chat agent configuration settings control the functionality that’s available to agents and their supervisors.") for your Chat agent configuration.
4. Click **Save**.

#### See Also

- [Create Chat Users](https://help.salesforce.com/s/articleView?id=service.live_agent_create_users.htm&release=264.0.0&type=5 "Before your users can assist customers with chat, you need to assign the users as Chat users. Chat users are support agents and supervisors who have the Salesforce permissions to assist customers with chat.")