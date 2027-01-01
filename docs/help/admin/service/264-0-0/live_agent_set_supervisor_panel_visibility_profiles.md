---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c822bb5c4f120673a4b033b5f83095fa480642acc735fb7df665efcbfa2cefa4
title: Set Visibility for the Supervisor Tab Through Profiles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/live_agent_set_supervisor_panel_visibility_profiles.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.live_agent_set_supervisor_panel_visibility_profiles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7d5196359ab0df008410a49ebe34a9881ef8861272cd0d5a46cbfae94217ce3
description: The Chat supervisor panel is your supervisors’ one-stop shop for finding information about their organizations’ chat buttons and chat agents. Make the Chat supervisor tab visible to users who are assigned to specified profiles.
products:
  - Service Cloud
release: "264"
---
# Set Visibility for the Supervisor Tab Through Profiles

The Chat supervisor panel is your supervisors’ one-stop shop for finding information about their organizations’ chat buttons and chat agents. Make the Chat supervisor tab visible to users who are assigned to specified profiles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24428e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24428e55 ">To set tab visibility for Chat features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24428e55 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_important.png)

Important

Legacy Chat will be retired on February 14, 2026. To avoid service interruptions to your end users, switch to enhanced Chat (formerly Messaging for In-App and Web). Enhanced Chat offers many of the legacy Chat [features that you love](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&language=en_US) plus asynchronous conversations that can be picked back up at any time. Learn about migrating in [Help](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&type=5&language=en_US) and [Trailhead](https://trailhead.salesforce.com/content/learn/modules/migrating-from-legacy-chat-to-enhanced-chat).

1. From Setup, enter Profiles in the Quick Find box, then select **Profiles**.
2. Click **Edit** next to the profile that you want to give access to the supervisor tab.
3. Set the visibility of the Chat supervisor tab to Default On.
4. Click **Save**.

After you give your users permission to access the Chat supervisor tab, set up access to the Chat supervisor panel in the Salesforce console.