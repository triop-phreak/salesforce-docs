---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 870b0ce79c4272525f7ee825db7f15916124a7ccaaf4634657176bbb6f727daa
title: Manage Object Access in Object Manager
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/perm_object_access_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.perm_object_access_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1e84d363401e8f6eefd3b4fe8d1c00a8a8e88d74f4e50225b63ff14d6814050
description: See the permission sets, permission set groups, and profiles that grant access to an object, and the level of access granted. You can also update the object permissions enabled in custom permission sets and profiles.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Manage Object Access in Object Manager

See the permission sets, permission set groups, and profiles that grant access to an object, and the level of access granted. You can also update the object permissions enabled in custom permission sets and profiles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17786e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17786e60 ">To access Object Manager:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17786e60 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note The Object Access Summary is available only for objects that support object permissions.

1. In Object Manager, select an object.
2. In the sidebar, click **Object Access**.
3. Click the tabs to see all permission sets, permission set groups, and profiles that have object permissions enabled for the object. To update object permissions in custom permission sets and custom profiles, click **Edit** on their tabs.

![The object access summary for the Account object in Object Manager.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/object_access_summary_edit.png)

#### See Also

- [Manage Permissions in the Permission Set and Permission Set Group Access Summaries](https://help.salesforce.com/s/articleView?id=platform.perm_sets_summary_page.htm&release=264.0.0&type=5 "To help you manage your users’ permissions, you can see and update all object, user, field, and custom permissions that are enabled for a permission set or permission set group in its summary page. You can also manage which permission set groups the permission set is included in and vice versa.")
- [View a User’s Access Summary](https://help.salesforce.com/s/articleView?id=platform.users_access_summary.htm&release=264.0.0&type=5 "To make managing permissions and troubleshooting access easier, in the User Access Summary, you can see a consolidated view of a user’s key details and assigned permissions and tabs. You can also manage the user’s assigned permission sets, permission set groups, public groups, and queues.")
- [View the Field Access Summary in Object Manager](https://help.salesforce.com/s/articleView?id=platform.users_field_perms_summary.htm&release=264.0.0&type=5 "See the permission sets, permission set groups, and profiles that grant access to a specific field, and the level of access granted.")