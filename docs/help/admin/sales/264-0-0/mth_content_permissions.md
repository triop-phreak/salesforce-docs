---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 335a2f02691e475dd8fe4e4b28c5cb2a182d2347fbfc86cfda38fb17b4de3b8b
title: Allow Learners to Access Enablement Site Content Collections
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mth_content_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mth_content_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae7a2ea1eef1944e26203203e00ce91a08ed4d77eac939c78c3b4425995907aa
description: Ensure that learners can access only the trails and modules that are relevant to their disciplines or job requirements. Create content collections for your different audiences, and then use permission sets to enable access to specific content collections. Only learners with permission to access a particular content collection can view and complete the trails and modules included in the collection.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Allow Learners to Access Enablement Site Content Collections

Ensure that learners can access only the trails and modules that are relevant to their disciplines or job requirements. Create content collections for your different audiences, and then use permission sets to enable access to specific content collections. Only learners with permission to access a particular content collection can view and complete the trails and modules included in the collection.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6658e63">User Roles and Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d6658e63 ">
              <strong>Enablement Site User Roles</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6658e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d6658e63 ">This topic supports these enablement site roles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6658e63 ">Salesforce Admins</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d6658e63 ">
              <strong>Required System Permissions</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6658e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d6658e63 ">To access the Content Permissions Assistant page in Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6658e63 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d6658e63 ">To create, edit, or delete content collections:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6658e63 ">Manage Content Collections</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d6658e63 ">To create or edit permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6658e63 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d6658e63 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6658e63 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_tip.png)

Tip These steps are also described in your Salesforce org. From Setup, in the Quick Find box, enter Enablement, and then select **Content Permissions Assistant**. The Content Permissions Assistant page provides a guided workflow for updating permissions, creating content collections, and assigning users.

1. Make sure that the right users—admins or content creators—have the appropriate permissions for maintaining content collections.
    1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    2. Select the permission set that you want to update.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_note.png)
        
        Note Or, create a permission set by clicking **New**. For License, select **Enablement Sites (myTrailhead)**, **Sales Enablement**, or **myTrailhead**—depending on which name you see in your org—and save your changes. The name has changed with different Salesforce versions, but the license behavior remains the same, and allows you to enable specific permissions for your enablement site.
    3. Select **System Permissions**.
        
        ![Select System Permissions on the permission set overview](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/mytrailhead/images/perm_set_admin_system_permissions.png)
    4. Click **Edit**.
    5. Select **Manage Content Collections** and **View All Content**, and save your changes.
        
        ![Enable the Manage Content Collections permission for the permission set.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/mytrailhead/images/perm_set_admin.png)
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_note.png)
        
        Note For information about all permissions that you can enable, see [Enablement Site Permissions List](https://help.salesforce.com/s/articleView?id=sales.mth_permissions_list.htm&release=264.0.0&type=5 "You can enable these system permissions on a permission set that uses the Sales Enablement (myTrailhead) permission set license.").
    6. Save again, and confirm your changes.
2. Refresh your browser tab.
3. Create the empty content collections for your different audiences.
    
    Each content collection is a record that you create in Salesforce and is initially an empty container. Later, your publishing team assigns trails and modules to a content collection from Trailmaker.
    
    1. From Setup, in the Quick Find box, enter Enablement, and then select **Content Collections**.
        
        ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_tip.png)
        
        Tip
        
        - If your company hasn’t set up its enablement site yet, this page is blank. Before you can create more content collections, provision your subdomain. You create your first content collection as part of this process. Complete the steps in [Set Up Your Enablement Site's Subdomain and First Content Collection](https://help.salesforce.com/s/articleView?id=sales.mth_set_up_your_mth_subdomain_and_namespace.htm&release=264.0.0&type=5 "Your subdomain is used in the URL where learners access your published trails and modules and where your authorized users log in to the Trailmaker apps. A subdomain name is an extension of your company’s brand. When you create your subdomain, you also create your company’s first content collection—a batch of content that you want to make available to certain learners. Later, you can create more content collections in Salesforce."), and then return here.
        - If you already have content published in an enablement site, this page lists one content collection, which was originally the namespace that you created when you provisioned your subdomain.
    2. Click **New Content Collection**.
    3. Enter a label and API name for the collection.
        
        For example, if you’re creating a content collection aimed at learners who must access content for compliance with certain regulations, name the collection Regulatory Compliance.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_note.png)
        
        Note
        
        - A content collection’s API name is used in content URLs, so the API name is visible to learners.
        - Each content collection API name must be [unique within your Salesforce org](https://help.salesforce.com/s/articleView?id=sales.mth_api_names_on_mytrailhead.htm&release=264.0.0&type=5 "Each content collection, release, trail, module, and unit on your enablement site has its own API name, which is a globally unique ID that references a content path in URLs.").
    4. Save your changes, or click **Save & New** to create more content collections.
4. Create permission sets for learners to access specific content collections.
    1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    2. Click **New**.
    3. Enter a label and a unique API name for the permission set.
        
        For example, if you’re creating a permission set that enables access to the Regulatory Compliance collection, name the permission set Regulatory Compliance Content Access.
    4. For License, select **Enablement Sites (myTrailhead)**, **Sales Enablement**, or **myTrailhead**—depending on which name you see in your org—and save your changes.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_note.png)
        
        Note The license name has changed with different Salesforce versions, but the license behavior remains the same, and allows you to enable specific permissions for your enablement site.
    5. On the Permission Set Overview page, select **Enablement Content Collections Access**.
        
        ![Enablement Content Collections Access settings on a permission set overview](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/mytrailhead/images/perm_set_content_collections_access.png)
    6. Click **Edit**.
    7. Select the content collections that you want this permission set to enable.
        
        For example, select the Regulatory Compliance content collection from the list of available collections, and add it to the list of enabled collections.
    8. Save your changes.
5. Assign users to the permission sets that you created to give those users access to the associated content collections.
    
    1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
    2. Select a user.
    3. Scroll to the Permission Set Assignments section of the user details, and click **Edit Assignments**.
    4. Select the permission set that enables access to the content collections that the user can access.
        
        For example, to give the user access to the Regulatory Compliance content collection, select Regulatory Compliance Content Access, and add it to the list of enabled permission sets.
    5. Save your changes.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_tip.png)
    
    Tip Alternatively, you can start from the permission set and add multiple users. On the permission set’s overview page, click **Manage Assignments**. Select all the users that you want to add, and then click **Add Assignments**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_note.png)
    
    Note When you change a user’s permissions, the change takes a few minutes to take effect.

#### See Also

- [Considerations for Getting Started with Content Collections](https://help.salesforce.com/s/articleView?id=sales.mth_content_permissions_considerations.htm&release=264.0.0&type=5 "Content collections provide flexibility for your company’s learning experience, but they also introduce complexity forenablement sites that have published content. If your company already has an enablement site, you can expand your learning experience by using content collections.")
- [Examples of Content Collections](https://help.salesforce.com/s/articleView?id=sales.mth_content_collections_examples.htm&release=264.0.0&type=5 "Each company’s learning experience is different and supports unique groups of learners and a broad range of training and enablement requirements. Content collections can be simple or complex, depending on the size and learning requirements of your company. To help you generate ideas for fulfilling your company’s specific content strategy, explore examples of suggested content collection scenarios.")
- [Enablement Site Permissions List](https://help.salesforce.com/s/articleView?id=sales.mth_permissions_list.htm&release=264.0.0&type=5 "You can enable these system permissions on a permission set that uses the Sales Enablement (myTrailhead) permission set license.")
- [Add Content to a Release from Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_add_content_to_release_from_tm_content.htm&release=264.0.0&type=5 "After you create your module and quizzes and assign all the necessary metadata, add the content to a release.")
- [Migrate Published Content to a Different Content Collection](https://help.salesforce.com/s/articleView?id=sales.mth_content_collections_migrate.htm&release=264.0.0&type=5 "You can move your company’s existing learning content from one content collection to another. For example, maybe your company previously published content under your enablement site’s single namespace before multiple content collections became available. And now, you want to move content to a content collection for a specific audience.")
- [_Video:_ Deliver Learning Content for Specific Audiences with myTrailhead Content Permissions](https://salesforce.vidyard.com/watch/hVpFiqLRi8sWE6St9t3T75)