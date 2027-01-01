---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9195cc18a0564970a8c0ecf340b78b69173f79ccb22bc6a63dc402954442a40f
title: Limit Profile Details to Required Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_profiles_filtering.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_profiles_filtering.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48a9037cc7b27351662244fe56c9d03e903950b12e5d434bbe06c7f0e2326126
description: Keep Salesforce as secure as possible. Limit users from viewing any profile names other than their own.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Limit Profile Details to Required Users

Keep Salesforce as secure as possible. Limit users from viewing any profile names other than their own.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Custom Profiles available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11000e110">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11000e110 ">To enable profile filtering:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11000e110 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note Profile filtering is enabled by default in all Salesforce orgs, but you can disable this setting.

If profile filtering is disabled, users can see all profile names, regardless of which permissions they have. If you enable profile filtering, you can restrict who sees profile information to the users who require the access for their job roles. To allow selected users to view all profiles, you can enable the View All Profiles permission for them. Users with these permissions can also view all profiles: Customize Application, Manage Users, Manage Profiles and Permission Sets, Create and Set Up Experiences, Manage Customer Users, Manage External Users, and Delegated External User Administrator.

1. From Setup, in the Quick Find box, enter User, and then select **User Management Settings**.
2. Enable **Profile Filtering**.

With Profile Filtering enabled, some users can still see profile names in specific scenarios. Profile names are exposed when users with permissions to perform these tasks take these actions:

- View the Setup Audit Trail if they have the View Setup and Configuration permission.
- Create a tab or record type with a wizard step that includes the assignment of tabs and record types to profiles.
- Set up delegated admins where looking up profiles is necessary to identify assignable profiles.
- Administer Salesforce as a delegated external user admin.
- Administer Salesforce as a delegated admin to view and assign profiles of the delegated group.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note When you enable Profile Filtering, users can’t create or edit login flows. To give users access to login flows, enable the View All Profiles permission.

#### See Also

- [User Permissions](https://help.salesforce.com/s/articleView?id=platform.admin_userperms.htm&release=264.0.0&type=5 "User permissions specify what tasks users can perform and what features users can access. For example, users with the View Setup and Configuration user permission can view Setup pages, and users with the API Enabled user permission can access any Salesforce API.")