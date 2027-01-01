---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7a97b0a62b280184f216f60e3b3aad1f5ccb0a2b14968d943d5bad7d2e25365
title: View the Field Access Summary in Object Manager
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_field_perms_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_field_perms_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c630a31c552f9f551be83fc69e0d3267f9e67b072f9a10c2caa78cf608d2509
description: See the permission sets, permission set groups, and profiles that grant access to a specific field, and the level of access granted.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# View the Field Access Summary in Object Manager

See the permission sets, permission set groups, and profiles that grant access to a specific field, and the level of access granted.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d56460e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56460e81 ">To access Object Manager:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56460e81 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note The Field Access Summary is available only for fields that support field permissions.

1. In Object Manager, select an object.
2. In the sidebar, click **Field Access**.
3. In the dropdown, select a field.
4. Click the tabs to see all permission sets, permission set groups, and profiles that have field permissions enabled for the field.

![The field access summary for the Description field on Account.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/field_access_summary.png)

#### See Also

- [Manage Object Access in Object Manager](https://help.salesforce.com/s/articleView?id=platform.perm_object_access_summary.htm&release=264.0.0&type=5 "See the permission sets, permission set groups, and profiles that grant access to an object, and the level of access granted. You can also update the object permissions enabled in custom permission sets and profiles.")
- [View a User’s Access Summary](https://help.salesforce.com/s/articleView?id=platform.users_access_summary.htm&release=264.0.0&type=5 "To make managing permissions and troubleshooting access easier, in the User Access Summary, you can see a consolidated view of a user’s key details and assigned permissions and tabs. You can also manage the user’s assigned permission sets, permission set groups, public groups, and queues.")