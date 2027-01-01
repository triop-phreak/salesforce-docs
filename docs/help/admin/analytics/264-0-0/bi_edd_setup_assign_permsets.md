---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3763da66012ea4170275544bfd6f873c7b0f4377a5e60992c13b5130841c626c
title: Assign Einstein Discovery Permission Sets to Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_setup_assign_permsets.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_setup_assign_permsets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd593fce1c2d01f18456f3c415b5730a060b8abbdb43b37542e9b3a5fb775462
description: After you have defined permission sets for Einstein Discovery users, you can assign the appropriate permission sets to individual users or groups of users. You can assign multiple permission sets to an individual user account.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Assign Einstein Discovery Permission Sets to Users

After you have defined permission sets for Einstein Discovery users, you can assign the appropriate permission sets to individual users or groups of users. You can assign multiple permission sets to an individual user account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21107e25">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21107e25 ">To assign a permission set to users:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21107e25 ">Assign Permission Sets</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Permission Sets, and select **Permission Sets**.
2. Click the permission set you want to assign to users. Assign the Manage Einstein Discovery permission set only to users who administer Einstein Discovery.
3. Click **Manage Assignments**, and click **Add Assignments**.
4. Select one or more users, and click **Assign**.
5. Click **Done**.

Any selected users now have access to the applicable features in Einstein Discovery.

#### See Also

- [Permission Sets and Permissions for Einstein Discovery](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_setup_user_permissions.htm&release=264.0.0&type=5 "To provide user access to Einstein Discovery functionality, the CRM Analytics Plus license and Einstein Predictions license provide standard permission sets and permissions that you can assign to user accounts.")
- [License and Permissions Requirements for Einstein Discovery](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_about_license.htm&release=264.0.0&type=5 "To use Einstein Discovery, your org must be provisioned with an applicable license, and user accounts must be assigned the appropriate permissions.")