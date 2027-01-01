---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 807423131dd469ce497b85b0e7fb82e142d15bc08be92fc7a7fc13042bde23f6
title: Set Visibility for the Chat Sessions Tab through Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/live_agent_set_sessions_tab_visibility_permission_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.live_agent_set_sessions_tab_visibility_permission_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 257e241fbe98936f8296012b6cb7d02bf4f3012be287615c99b2047224930e28
description: Session records store information about your agents’ and customers’ interactions online, such as how many chat requests were processed, how long agents spent online, or how long agents were actively engaged in chats with customers. Make the Chat sessions tab visible to users who are assigned to specified permission sets.
products:
  - Service Cloud
release: "264"
---
# Set Visibility for the Chat Sessions Tab through Permission Sets

Session records store information about your agents’ and customers’ interactions online, such as how many chat requests were processed, how long agents spent online, or how long agents were actively engaged in chats with customers. Make the Chat sessions tab visible to users who are assigned to specified permission sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25997e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25997e58 ">To set tab visibility for Chat features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25997e58 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_important.png)

Important

Legacy Chat will be retired on February 14, 2026. To avoid service interruptions to your end users, switch to enhanced Chat (formerly Messaging for In-App and Web). Enhanced Chat offers many of the legacy Chat [features that you love](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&language=en_US) plus asynchronous conversations that can be picked back up at any time. Learn about migrating in [Help](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&type=5&language=en_US) and [Trailhead](https://trailhead.salesforce.com/content/learn/modules/migrating-from-legacy-chat-to-enhanced-chat).

Alternatively, you can give users access to the Chat sessions tab through profiles.

1. From Setup, enter Permission Sets in the Quick Find box, then select **Permission Sets**.
2. Click the name of a permission set, or create a permission set.
3. Click **Object Settings**.
4. Click **Chat Sessions**.
5. Click **Edit**.
6. In Tab Settings, select Available and Visible.
7. Click **Save**.

#### See Also

- [Set Visibility for the Chat Sessions Tab through Profiles](https://help.salesforce.com/s/articleView?id=service.live_agent_set_sessions_tab_visibility_profiles.htm&release=264.0.0&type=5 "Session records store information about your agents’ and customers’ interactions online, such as how many chat requests were processed, how long agents spent online, or how long agents were actively engaged in chats with customers. Make the Chat sessions tab visible to users who are assigned to specified profiles.")
- [Chat Session Records](https://help.salesforce.com/s/articleView?id=service.live_agent_session_records.htm&release=264.0.0&type=5 "Every time your agents log in to Chat, a Chat session record is automatically created. These session records store information about your agents’ and customers’ interactions online, such as how many chat requests were processed, how long agents spent online, or how long agents were actively engaged in chats with customers.")