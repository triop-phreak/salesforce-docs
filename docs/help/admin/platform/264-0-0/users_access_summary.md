---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e62b7254ecbfab2b47c05ca3603a7ea2a9c8cf5fa0edf4ca8f6cd8a8d9abd3b
title: View a User’s Access Summary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_access_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_access_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf648527c707b3003a8226f184f81b75216f176057f5a324130f3636e446c14c
description: To make managing permissions and troubleshooting access easier, in the User Access Summary, you can see a consolidated view of a user’s key details and assigned permissions and tabs. You can also manage the user’s assigned permission sets, permission set groups, public groups, and queues.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# View a User’s Access Summary

To make managing permissions and troubleshooting access easier, in the User Access Summary, you can see a consolidated view of a user’s key details and assigned permissions and tabs. You can also manage the user’s assigned permission sets, permission set groups, public groups, and queues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25286e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25286e60 ">To view a user’s User Access Summary:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25286e60 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note In some situations, updates to the user’s assignments aren’t displayed immediately. To make sure you have the most up-to-date data, refresh the summary page in your browser.

The user can be assigned other access features not listed in this summary.

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Select a user.
3. Click **View Summary**. To make sure you have the most up-to-date data, refresh the summary page in your browser.
    
    ![The user access summary page, with both the User Details and User Access Summary sections displayed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/user_access_summary_updated.png)
    
    The standard and custom user fields that are displayed match the User Details section of the user’s assigned user profile page layout.
4. Review the user’s assigned permissions and tabs. To see which profile, permission sets, or permission set groups are granting the user a specific permission, click the permission's row-level action, and then click **Access Granted By**.
    
    You can also view and update the permission sets, permission set groups, public groups, and queues that the user is added to.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)
    
    Note In the Field Permissions tab, only fields whose access can be configured are displayed. Fields that don’t support field-level security aren’t displayed.

#### See Also

- [Manage Permissions in the Permission Set and Permission Set Group Access Summaries](https://help.salesforce.com/s/articleView?id=platform.perm_sets_summary_page.htm&release=264.0.0&type=5 "To help you manage your users’ permissions, you can see and update all object, user, field, and custom permissions that are enabled for a permission set or permission set group in its summary page. You can also manage which permission set groups the permission set is included in and vice versa.")
- [Manage Object Access in Object Manager](https://help.salesforce.com/s/articleView?id=platform.perm_object_access_summary.htm&release=264.0.0&type=5 "See the permission sets, permission set groups, and profiles that grant access to an object, and the level of access granted. You can also update the object permissions enabled in custom permission sets and profiles.")