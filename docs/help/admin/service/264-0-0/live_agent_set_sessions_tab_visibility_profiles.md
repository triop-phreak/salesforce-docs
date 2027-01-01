---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3fd32bd5ca6922efce76be9faa5f2617231cdc9a8dd2ad3077300d73edb3772
title: Set Visibility for the Chat Sessions Tab through Profiles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/live_agent_set_sessions_tab_visibility_profiles.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.live_agent_set_sessions_tab_visibility_profiles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f68e8231fdcd5c612de9d8539c3c6b738791bad46c9c75d2ba81724aff1dec9
description: Session records store information about your agents’ and customers’ interactions online, such as how many chat requests were processed, how long agents spent online, or how long agents were actively engaged in chats with customers. Make the Chat sessions tab visible to users who are assigned to specified profiles.
products:
  - Service Cloud
release: "264"
---
# Set Visibility for the Chat Sessions Tab through Profiles

Session records store information about your agents’ and customers’ interactions online, such as how many chat requests were processed, how long agents spent online, or how long agents were actively engaged in chats with customers. Make the Chat sessions tab visible to users who are assigned to specified profiles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31604e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31604e58 ">To set tab visibility for Chat sessions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31604e58 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_important.png)

Important

Legacy Chat will be retired on February 14, 2026. To avoid service interruptions to your end users, switch to enhanced Chat (formerly Messaging for In-App and Web). Enhanced Chat offers many of the legacy Chat [features that you love](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&language=en_US) plus asynchronous conversations that can be picked back up at any time. Learn about migrating in [Help](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&type=5&language=en_US) and [Trailhead](https://trailhead.salesforce.com/content/learn/modules/migrating-from-legacy-chat-to-enhanced-chat).

Alternatively, you can give users access to the Chat sessions tab through permission sets.

1. From Setup, enter Profiles in the Quick Find box, then select **Profiles**.
2. Select a support agent profile.
3. Click **Edit**.
4. Set the visibility of the Chat sessions tab to Default On.
5. Click **Save**.

#### See Also

- [Set Visibility for the Chat Sessions Tab through Permission Sets](https://help.salesforce.com/s/articleView?id=service.live_agent_set_sessions_tab_visibility_permission_sets.htm&release=264.0.0&type=5 "Session records store information about your agents’ and customers’ interactions online, such as how many chat requests were processed, how long agents spent online, or how long agents were actively engaged in chats with customers. Make the Chat sessions tab visible to users who are assigned to specified permission sets.")
- [Chat Session Records](https://help.salesforce.com/s/articleView?id=service.live_agent_session_records.htm&release=264.0.0&type=5 "Every time your agents log in to Chat, a Chat session record is automatically created. These session records store information about your agents’ and customers’ interactions online, such as how many chat requests were processed, how long agents spent online, or how long agents were actively engaged in chats with customers.")