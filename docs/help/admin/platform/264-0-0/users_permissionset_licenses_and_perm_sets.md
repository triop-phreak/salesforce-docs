---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9111022edf082218dc65c817c755d535086e41bfbfa758b3de04c1a813d8d95
title: Create a Permission Set Associated with a Permission Set License
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_permissionset_licenses_and_perm_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_and_perm_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0bd5f8b5a0f2fc5847972f066023c1fcbd75ad69579e121f14ba1e6198977239
description: For users to access license functionality, they must both be assigned the permission set license and a permission set containing the feature permissions.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Create a Permission Set Associated with a Permission Set License

For users to access license functionality, they must both be assigned the permission set license and a permission set containing the feature permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10033e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10033e75 ">To assign a permission set license:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10033e75 ">Manage Users</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10033e75 ">To assign a permission set to users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10033e75 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

Make sure to follow instructions for your permission set license-related feature. You can’t add permission sets that are associated with permission set licenses to managed packages. If you purchased a license that comes with standard permission sets, such as Sales User, permission sets are auto-generated for you.

1. From Setup, enter Company Information in the Quick Find box, then select **Company Information** and scroll down to Permission Set Licenses.
2. From Setup, enter Permission Sets in the Quick Find box, then select **Permission Sets**.
3. Click **New**.
4. Enter your permission set information.
5. For License, select the license to associate with this permission set.
    
    ![The permission set creation page with the License selection option highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/perm_sets_psls.png)
    
    When you select a specific permission set license, any user assigned to the permission set is auto-assigned the permission set license. If you select --None--, you must manually assign the permission set license to users before you can add them to the new permission set.
6. Select the feature permissions to enable for your permission set. Use Find Settings to search for them quickly. Refer to the documentation for your feature to see which permissions are available with a specific permission set license.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_example.png)

Example Let’s say you purchased an Identity Connect permission set license. This permission set license contains a permission that grants access to the Identity Connect product features, such as providing Active Directory integration. To grant a user access to this permission:

- Ensure that the user has the Identity Connect permission set license. Users who don’t have the associated permission set license for a permission set you create can’t use the permission set. You can check which permission set licenses a user has by viewing the Permission Set License Assignments section of the user detail page.
- Create a permission set and name it something like “Identity Connect Permissions.” From License, choose **Identity Connect**. While still in the permission set, go to Find Settings, search for **Identity Connect**, and select the **Use Identity Connect** system permission.
- Assign a user to the permission set.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note If you remove a permission set from a user, related permission set license assignments are automatically removed in most cases. Automatic unassignment doesn't occur when updates are made via user access policies, when the user requires the license through another permission set, when removing a licensed permission set from a permission set group, or when unassigning 50 or more permission sets or permission set groups at once.

#### See Also

- [Permission Set Licenses](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_overview.htm&release=264.0.0&type=5 "Permission set licenses entitle users to access additional features not included in their assigned user license. Users can be assigned any number of permission set licenses.")
- [Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&release=264.0.0&type=5 "A permission set is a collection of settings and permissions that give users access to various tools and functions. Permission sets extend users’ functional access without changing their profiles and are the recommended way to manage your users’ permissions.")