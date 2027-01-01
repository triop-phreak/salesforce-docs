---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9651baa5278c41add3f6d3507a79d8e26aa524d86aaefec43eb6c76f6c12ac7
title: Create and Assign Chat Skills
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/live_agent_create_skills.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.live_agent_create_skills.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 840bdfa67d7503ed47e74ac8c98522b36a2ca449c09958e6ac4eec59d7894f29
description: Skills identify your agents’ areas of expertise. When you assign an agent to a skill, that agent receives chat requests that are related to the agent’s skill areas. You can also enable your supervisors to assign skills to agents. This information applies to Live Agent routing for chats only.
products:
  - Service Cloud
release: "264"
---
# Create and Assign Chat Skills

Skills identify your agents’ areas of expertise. When you assign an agent to a skill, that agent receives chat requests that are related to the agent’s skill areas. You can also enable your supervisors to assign skills to agents. This information applies to Live Agent routing for chats only.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10445e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10445e58 ">To create skills:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10445e58 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10445e58 ">To assign skills (supervisors): </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10445e58 ">Assign Chat Skills to Users OR Customize Application</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_important.png)

Important

Legacy Chat will be retired on February 14, 2026. To avoid service interruptions to your end users, switch to enhanced Chat (formerly Messaging for In-App and Web). Enhanced Chat offers many of the legacy Chat [features that you love](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&language=en_US) plus asynchronous conversations that can be picked back up at any time. Learn about migrating in [Help](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&type=5&language=en_US) and [Trailhead](https://trailhead.salesforce.com/content/learn/modules/migrating-from-legacy-chat-to-enhanced-chat).

Before you can assign a user or profile to a skill or remove a user or profile from a skill, chat must be enabled.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_note.png)

Note The Skill object is visible to all users. No user permissions are needed to view skills.

1. From Setup, enter Skills in the Quick Find box, then select **Skills**.
2. Click **New**.
3. Enter a name for the skill.
    
    For example, you can create a skill that’s called “Accounts” for agents who specialize in questions about customer accounts.
4. In the Assign Users area, select the users whom you want to associate with the skill.
5. In the Assign Profiles area, select the profiles that you want to associate with the skill.
6. Click **Save**.

To enable supervisors to assign skills, enable the “Assign Chat Skills to Users” permission on their profiles, or assign it to individual users via a permission set. When supervisors have this permission, they can go to **Setup** | **Customize** | **Chat Skills** and update the assigned profiles or users under each skill.