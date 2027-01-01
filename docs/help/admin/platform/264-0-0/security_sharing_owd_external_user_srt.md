---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88e7720c8b4db017c1e25625f82b0afd242682e7f7d2d4c2bb5535ef809c8ab1
title: Control Standard Report Visibility
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/security_sharing_owd_external_user_srt.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.security_sharing_owd_external_user_srt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b29396c8425289c040d10039d7afe9e2000d286aa09873fc3f3544626813884c
description: Show or hide standard reports that might expose data of users to whom a user doesn’t have access.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Control Standard Report Visibility

Show or hide standard reports that might expose data of users to whom a user doesn’t have access.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d68801e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68801e75 ">To set standard report visibility:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68801e75 ">Manage Sharing</td>

          </tr>
        </tbody>
      </table>

You can control whether users can see reports based on standard report types that can expose data of users to whom they don’t have access. When User Sharing is first enabled, all reports that contain data of users to whom a viewing user doesn’t have access are hidden.

1. From Setup, in the Quick Find box, enter Sharing Settings, then select **Sharing Settings**.
2. Click **Edit** in the Organization-Wide Defaults area.
3. To allow users to view reports based on standard report types that can expose data of users to whom they don’t have access, select the **Standard Report Visibility** checkbox. Or, to hide these reports, deselect this checkbox.
4. Click **Save**.

Notes about visibility:

- If the organization-wide default for the user object is Private and the **Standard Report Visibility** checkbox is selected, a person viewing the report can see the names of users that are listed in the report. To see details such as username and email address, the viewer must have access to the users.
- When you deselect the **Standard Report Visibility** checkbox, users with the “View All Users” permission can still see all reports based on standard report types, except for some administrative reports. All users can view the Administrative Reports report type and manage reports associated with it. However, to view the Administrative Reports folder and other reports within it, such as user and approval request reports, you require the "View Setup and Configuration" permission. If the organization-wide default for the user object is Public Read Only, these reports are visible to all users.
- If the organization-wide default for the user object is Public, the data that is exposed in standard report types includes data from fields on records that other users own. All information from the secondary records is exposed, including information that isn’t directly related to the current user. For example, if user object sharing is set to Public, the standard Accounts with Assets report exposes user data from the Accounts object and the Assets object.
- Visibility behavior also differs for standard and custom report types:
    - Standard Report types operate on the primary object's sharing settings. For example, the Accounts and Assets standard report type respects only the Accounts sharing settings.
    - Custom Report Types respect both primary and secondary object sharing. For example, the Accounts and Assets custom report types respect the sharing settings of both Accounts and Assets.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_important.png)

Important When Analytics sharing is in effect, all users in the organization get Viewer access to report and dashboard folders that are shared with them. Users who have been designated Manager or Editor on a folder, and users with extra administrative permissions, can have more access. Each user’s access to folders is based on the combination of folder access and user permissions. To ensure that standard report folders are hidden as needed, remove sharing for all users from the folders. Then deselect the **View Dashboards in Public Folders** and **View Reports in Public Folders** checkboxes for the users’ profiles.

#### See Also

- [User Sharing and Visibility](https://help.salesforce.com/s/articleView?id=platform.security_sharing_users.htm&release=264.0.0&type=5 "User Sharing enables you to show or hide an internal or external user from another user in your organization.")
- [Report Types Support for User Sharing](https://help.salesforce.com/s/articleView?id=platform.security_sharing_users_srt.htm&release=264.0.0&type=5 "Reports based on standard report types might expose data of users to whom a user doesn’t have access.")