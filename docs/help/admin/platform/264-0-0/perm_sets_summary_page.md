---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d923fc5a42e36100b71cf0fddd092a30ce94e85988a9e1d03d53262b5b77c219
title: Manage Permissions in the Permission Set and Permission Set Group Access Summaries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/perm_sets_summary_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.perm_sets_summary_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97518aa60dab0520a44421461db2eb0d7b213b39e34f2f00b2f83d7c1310b595
description: To help you manage your users’ permissions, you can see and update all object, user, field, and custom permissions that are enabled for a permission set or permission set group in its summary page. You can also manage which permission set groups the permission set is included in and vice versa.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Manage Permissions in the Permission Set and Permission Set Group Access Summaries

To help you manage your users’ permissions, you can see and update all object, user, field, and custom permissions that are enabled for a permission set or permission set group in its summary page. You can also manage which permission set groups the permission set is included in and vice versa.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12944e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12944e60 ">To view the permission set or permission set group summary:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12944e60 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12944e60 ">To edit the permission set or permission set group:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12944e60 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note In some situations, updates to the permission set or permission set group aren’t displayed immediately. To make sure you have the most up-to-date data, refresh the summary page in your browser.

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**. Or, in the Quick Find box, enter Permission Set Groups, and then select **Permission Set Groups**.
2. Select a permission set or permission set group.
3. Click **View Summary**. To make sure you have the most up-to-date data, refresh the summary page.
4. Review information about the permission set or permission set group. You can update a permission set's related permission set groups or the permission set group’s included permission sets by clicking **Add** or **Remove**. In the permission set summary, you can also edit the included permissions.

Keep these considerations about the summary page in mind:

- In the Field Permissions tab, only fields whose access can be configured are displayed. Fields that don’t support field-level security aren’t displayed.
- In the permission set summary, you can't add field permissions for custom fields on custom objects.
- The permission set or permission set group can be referenced in other features not listed in this summary.
- For standard permission sets, the Created Date is the Salesforce org’s creation date.

#### See Also

- [Manage Object Access in Object Manager](https://help.salesforce.com/s/articleView?id=platform.perm_object_access_summary.htm&release=264.0.0&type=5 "See the permission sets, permission set groups, and profiles that grant access to an object, and the level of access granted. You can also update the object permissions enabled in custom permission sets and profiles.")
- [View a User’s Access Summary](https://help.salesforce.com/s/articleView?id=platform.users_access_summary.htm&release=264.0.0&type=5 "To make managing permissions and troubleshooting access easier, in the User Access Summary, you can see a consolidated view of a user’s key details and assigned permissions and tabs. You can also manage the user’s assigned permission sets, permission set groups, public groups, and queues.")