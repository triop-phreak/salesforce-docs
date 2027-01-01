---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b180cb173a605d9e32c74379971c4ff7bfa0ee152141f413c63cfe2eeebbc0ec
title: Manage Public Group Membership
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/manage_public_group_membership.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.manage_public_group_membership.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d029d4ca2e5113b2b7f0149ebe5d595a40738aaa8f5fe783ae9236b6d575c0f
description: In public groups, you can assign and remove members such as users, other groups, roles, and portal roles. Where you manage public group membership depends on the type of updates that you’re making.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Manage Public Group Membership

In public groups, you can assign and remove members such as users, other groups, roles, and portal roles. Where you manage public group membership depends on the type of updates that you’re making.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48599e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48599e60 ">View the Public Group Access Summary:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48599e60 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_tip.png)

Tip Setup with Agentforce can help you manage public group membership more efficiently. For more information, see [Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_overview.htm&language=en_US) and [User Management in Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_user_management.htm&language=en_US).

## Manage Public Group Membership in a Group’s Access Summary

If you’re managing different members for a single public group, it’s most efficient to use the public group’s access summary.

1. From Setup, in the Quick Find box, enter Public Groups, then and select **Public Groups**.
2. Select a public group, and then click **View Summary**.
3. In the All Public Group Members section, select the tab for the member type.
    - Users
    - Public Groups
    - Roles
    - Roles & Internal Subordinates
    - Roles, Internal & Portal Subordinates
    - Territories
4. To add members to the selected public group, click **Add Members**.
5. To remove the selected members from the public group, click **Remove Members**.

When you manage the membership of public groups, keep these considerations in mind.

- You can add or remove up to 100 members at a time.
- The search function works only for the Full Name field in the Users tab and for the Label field in the other tabs.
- You can add and delete multiple members from different tabs (100 members total).
- In the Channel Programs and Level Groups and Territories tabs, you can see only the features that you have access to.
- You can’t add members for the Channel Programs and Level Groups and Territories tabs, but you can delete members.

## Manage a User’s Public Group Membership in the User Access Summary

If you’re viewing and managing public group membership for an individual user, it’s most efficient to use the user’s access summary.

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Select a user, and then click **View Summary**.
3. Under the Groups and Queues section, go to the **Public Group Membership** tab. You can view the user’s assigned public groups.
4. To add the user to public groups, click **Add**.
5. To remove the user from public groups, select one or more public groups, and then click **Remove**.

To help you manage the public group membership more easily, you can search the list by Label and sort it by Label or API Name.