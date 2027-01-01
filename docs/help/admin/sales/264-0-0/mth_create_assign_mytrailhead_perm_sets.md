---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80fa3192efc772ed3f2437ac3eee40b38c0c0ed9d613006883a69eac47c9baab
title: Enable Features for Different Publishing Roles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mth_create_assign_mytrailhead_perm_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mth_create_assign_mytrailhead_perm_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9fbb214617054fe03cbc13c6730a7a0e6c75443aec2a15ae46ffc2c59e8fca67
description: Ensure that your company’s content writers, publishers, and other stakeholders can access the features that are relevant to their specific roles. Create permission sets for the different publishing roles at your company, enable the permissions that correspond to the features they use, and assign the appropriate users.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Enable Features for Different Publishing Roles

Ensure that your company’s content writers, publishers, and other stakeholders can access the features that are relevant to their specific roles. Create permission sets for the different publishing roles at your company, enable the permissions that correspond to the features they use, and assign the appropriate users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9199e63">User Roles and Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d9199e63 ">
              <strong>Enablement Site User Roles</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9199e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d9199e63 ">This topic supports these enablement site roles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9199e63 ">Salesforce Admins</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d9199e63 ">
              <strong>Required System Permissions</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9199e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d9199e63 ">To create or edit permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9199e63 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d9199e63 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9199e63 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

For example, let’s say that you want to create a permission set for writers who prepare content for publication. Most likely, writers require only the Create Content and Preview Release permissions. The other available permissions aren’t applicable to their role at the company.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_note.png)

Note For information about all permissions that you can enable, see [Enablement Site Permissions List](https://help.salesforce.com/s/articleView?id=sales.mth_permissions_list.htm&release=264.0.0&type=5 "You can enable these system permissions on a permission set that uses the Sales Enablement (myTrailhead) permission set license.").

1. Create a permission set for one of your company’s publishing roles.
    1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    2. Click **New**.
    3. Enter a label and a unique API name for the permission set.
        
        For example, if you’re creating a permission set for your content creators, name the permission set Enablement Site Content Creators.
    4. For License, select **Enablement Sites (myTrailhead)**, **Sales Enablement**, or **myTrailhead**—depending on which name you see in your org—and save your changes.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_note.png)
        
        Note The license name has changed with different Salesforce versions, but the license behavior remains the same, and allows you to enable specific permissions for your enablement site.
    5. On the Permission Set Overview page, select **System Permissions**.
        
        ![Select System Permissions on the permission set overview](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/mytrailhead/images/perm_set_writer.png)
    6. Click **Edit**.
    7. Select the permissions that you want to include in the permission set, and save your changes.
        
        For the Enablement Site Content Creators permission set, select **Create Content** and **Preview Release**.
2. Assign the appropriate users to the permission set.
    
    1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
    2. Select a user.
    3. Scroll to the Permission Set Assignments section of the user details, and click **Edit Assignments**.
    4. Select the permission set that you created for the user’s role.
        
        To add a writer to the Enablement Site Content Creators permission set, select **Enablement Site Content Creators**, and add it to the list of enabled permission sets.
    5. Save your changes.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_tip.png)
    
    Tip Alternatively, you can start from the permission set and add multiple users. On the permission set’s overview page, click **Manage Assignments**. Select all the users that you want to add, and then click **Add Assignments**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_note.png)
    
    Note When you change a user’s permissions, the change takes a few minutes to take effect.

#### See Also

- [User Roles for an Enablement Site](https://help.salesforce.com/s/articleView?id=sales.mth_mytrailhead_roles.htm&release=264.0.0&type=5 "Users in different roles engage with your enablement site throughout the content lifecycle. Depending on your company’s size and available talent, users can perform more than one role.")
- [Enablement Site Permissions List](https://help.salesforce.com/s/articleView?id=sales.mth_permissions_list.htm&release=264.0.0&type=5 "You can enable these system permissions on a permission set that uses the Sales Enablement (myTrailhead) permission set license.")