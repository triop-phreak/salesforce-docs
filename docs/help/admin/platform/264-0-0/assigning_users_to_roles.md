---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a27ea2fd09bc8102c048992a57fab7ca34b49ab4c3ad66c26767ef52ec81ff9
title: Assign Users to Roles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/assigning_users_to_roles.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.assigning_users_to_roles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de16b94eb7a792ab93ce15ed37787ded1928a65fb59b83d5e2b4b5d303cbc3e0
description: Assign users to a role in the role hierarchy.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Assign Users to Roles

Assign users to a role in the role hierarchy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15813e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15813e75 ">To assign users to roles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15813e75 ">Manage Internal Users</td>

          </tr>
        </tbody>
      </table>

You can assign a role during the user's creation or from the role's page, which is described in this topic.

1. From Setup, in the Quick Find box, enter Roles, and then select **Roles**.
2. Click **Assign** next to the name of the desired role.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)
    
    Note You can also access this page by clicking **Assign Users to Role** on the role’s detail page. Large organizations should consider assigning roles via the [SOAP API](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/) for efficiency.
3. Make a selection from the dropdown list to show the available users.
4. Select a user on the left, and click **Add** to assign the user to this role.
5. Click **Save**.

To view sharing group members, click **Role** or **Role and Subordinates** in the Sharing Groups field.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note Removing a user from the Selected Users list deletes the role assignment for that user.

#### See Also

- [Create a User Role](https://help.salesforce.com/s/articleView?id=platform.admin_roles.htm&release=264.0.0&type=5 "In the role hierarchy, users have access to records owned by or shared with users in roles below them. Roles within the hierarchy affect access on components such as records and reports.")
- [_Designing Record Access for Enterprise Scale_: Group Membership Locking](https://developer.salesforce.com/docs/atlas.en-us.draes.meta/draes/draes_group_membership_locking.htm)