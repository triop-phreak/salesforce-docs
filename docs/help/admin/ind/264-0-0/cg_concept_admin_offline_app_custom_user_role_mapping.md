---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b294c6d045cf7fa5dd278fca7af10ba2e9c03846832d47ace11e2b56a0deb2e
title: Review Custom Permission User Role Mappings for the Consumer Goods Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_offline_app_custom_user_role_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_offline_app_custom_user_role_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ecdec5d3e96742be7ee292dc3b1d8b7ccdd5fa303971ebd4864fc5ce06b387c
description: With custom permission user role mapping, users can access the required features or processes they need for their role on the Consumer Goods Cloud mobile app. When you install the Consumer Goods Cloud managed package, the user role mapping is done automatically for custom permissions if you run the PostInstallDemoSetupDataBatch Apex class. If you're a customer who's upgrading the managed package, the user role mapping is done when you manually upload the demo data through Static Resource files for the release.
products:
  - Consumer Goods
release: "264"
---
# Review Custom Permission User Role Mappings for the Consumer Goods Mobile App

With custom permission user role mapping, users can access the required features or processes they need for their role on the Consumer Goods Cloud mobile app. When you install the Consumer Goods Cloud managed package, the user role mapping is done automatically for custom permissions if you run the PostInstallDemoSetupDataBatch Apex class. If you're a customer who's upgrading the managed package, the user role mapping is done when you manually upload the demo data through Static Resource files for the release.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d93310e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93310e63 ">To review the custom permission user role mapping:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93310e63 ">System Administrator</td>

          </tr>
        </tbody>
      </table>

To learn about custom permissions for a permission set and how to manage them, see [Custom Permissions](https://help.salesforce.com/s/articleView?id=platform.custom_perms_overview.htm&type=5&language=en_US).

The user role is mapped to a custom permission and custom permissions are assigned to permission sets. Custom Permission User Role Mapping records are created via Static Resources.

To review the custom permission user role mappings:

1. From the App Launcher, find and select **Custom Permission User Role Mapping**.
    
    You can see all the out-of-the-box custom user role mappings.
2. Select a mapping to view it’s details and validate the User Role Name in the Details section.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)
    
    Note Changes to out-of-the-box custom user role mappings can lead to incorrect or inconsistent behavior for users on the Consumer Goods Cloud (CG Cloud) mobile app.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_example.png)

Example When you assign hybrid users with the required user permission sets, the app automatically maps the hybrid user role to the CGCloud\_Hybrid\_User custom permission. This enables the required features to appear for hybrid users on the CG Cloud mobile app.

#### See Also

- [Assign Permission Sets to Managed Package Users](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_offline_app_permsets.htm&language=en_US)
- [Enable Custom Permissions in Permission Set](https://help.salesforce.com/s/articleView?id=platform.perm_sets_custom_perms.htm&language=en_US)