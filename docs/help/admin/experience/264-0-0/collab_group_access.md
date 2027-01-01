---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd17b14765cfecc1e02d18142b76cfbac6aac09fecc7d30ad93f05a775a4135f
title: Change the Access Level of a Chatter Group
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_group_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_group_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f005929a52c63894d412203a3a9d6363b58585bbb5d226da81104a637c210de
description: Edit a Chatter group’s settings to change its access level. For example, you open up an unlisted group to a wider audience by converting it to a private or public group. You can edit the settings for Chatter groups that you own or manage.
products:
  - Experiences
release: "264"
---
# Change the Access Level of a Chatter Group

Edit a Chatter group’s settings to change its access level. For example, you open up an unlisted group to a wider audience by converting it to a private or public group. You can edit the settings for Chatter groups that you own or manage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Contact Manager</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7779e84">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7779e84 ">To edit public or private Chatter groups:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7779e84 ">
              <p>Group owner or group manager role</p>
              <p>OR</p>
              <p>Modify All Data to
                edit public and private groups</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Unlisted
                Groups to edit unlisted groups</p>
            </td>

          </tr>
        </tbody>
      </table>

As a group owner or manager, you can change groups from private to public, or from public to private by [editing the group settings](https://help.salesforce.com/s/articleView?id=experience.collab_group_editing.htm&release=264.0.0&type=5 "To change a Chatter group’s owner, edit group settings. Only the current group owner and people with the Modify All Data permission can change the owner.").

When you change a private group to public, a few things happen:

- Updates and files are visible to all users.
- All pending requests to join the group are accepted.
- Anyone can join the group.

Private groups with customers can’t be converted to other group types. You can't change the group access level for private groups that allow customers.

1. In Salesforce Classic, click **Group Settings** on the group detail page. In the Lightning Experience, click the **Edit Group** button in the group header.
2. Change the access level for the group.
3. Save your changes.