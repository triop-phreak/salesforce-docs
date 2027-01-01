---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ffb984dac70fe05fab4aa06ae983cd3459e28c25d3d2a1bfd6b7af2b6039095a
title: View Group Lists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_groups_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_groups_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3cf23eaf2af212e84e86f1341bef0c19b46554a53cff9e7876017d24e36e4c94
description: View and edit information about a group and its members.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# View Group Lists

View and edit information about a group and its members.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d64319e79">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64319e79 ">To edit a public group:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64319e79 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

1. Click the control that matches the type of group.
    - For personal groups, in your personal settings, click **Personal**, and then click **My Groups**.
    - For public groups, from Setup, in the Quick Find box, enter Public Groups, and then select **Public Groups**.
2. To display the group’s detail page, click the name of a group in the Groups related list.
    - To edit the group membership, click **Edit**.
    - To delete the group, click **Delete**.
    - To view active group members, see the Group Members related list.
    - To view all group members and users who have equivalent access because they’re higher in the role or territory hierarchy, click **View All Users**. From the All Users in Group related list you can view detailed user information, edit user information, and access-related information.

You can also view the public groups that a user is a member of. From Setup, in the Quick Find box, enter Users, then select **Users** and select the user. In the Public Group Membership related list, you can:

- Create a public group by clicking **New Group**.
- Click a public group name to view its details.

#### See Also

- [Public and Personal Groups](https://help.salesforce.com/s/articleView?id=platform.user_groups.htm&release=264.0.0&type=5 "A group consists of a set of users. A group can contain individual users, other groups, or the users in a particular role or territory. It can also contain the users in a particular role or territory plus all the users below that role or territory in the hierarchy.")