---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9931c12b658dd779976609d31549a57937604de74fdf149bfbd94cfa6bac1d43
title: Install Consumer Goods Cloud Managed Packages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_reference_admin_install_managed_packages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_install_managed_packages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2bd885eb495ac2579a8e3701186f0fec6eaf5d11477ad732dc388a38aa85c404
description: Steps to install the latest Consumer Goods Cloud Mobile Sync and Consumer Goods Cloud Managed packages.
products:
  - Consumer Goods
release: "264"
---
# Install Consumer Goods Cloud Managed Packages

Steps to install the latest Consumer Goods Cloud Mobile Sync and Consumer Goods Cloud Managed packages.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note

The Consumer Goods Cloud managed packages are part of the Enhanced Model.

If you use the Consumer Goods Cloud Enhanced Platform Data Model, or you aren't sure which data model your org uses, see [Understand Retail Execution Data Models](https://help.salesforce.com/s/articleView?id=ind.cg_concept_understand_re_models.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong>, and
                <strong>Unlimited</strong> editions with Consumer Goods
                Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on
                licenses.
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d96004e79">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d96004e79 ">To install the managed package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d96004e79 ">System Administrator</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note Always test Consumer Goods Cloud packages in your sandbox before moving to production. Reproducing issues in a sandbox speeds up the Salesforce support process. Sandboxes are key for upgrade checks, bug fixes, and ensuring compatibility.

To install the Consumer Goods Cloud Managed package, change the Default Language and Default Locale to English (en\_US) for your org.

The packages include the latest patch releases. Use these links to install to the latest version of the packages.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note Install the Consumer Good Cloud Mobile Sync package to sync the data between Salesforce and mobile devices. If you don’t want to install the sync package, you can skip steps 1 and 2.

1. To install Consumer Goods Cloud Mobile Sync, go to [https://sf-industries.my.salesforce-sites.com/cgcloudsync](https://sf-industries.my.salesforce-sites.com/cgcloudsync).
2. Select **Install for Admins Only**, and click **Install**. Then, grant website access and click **Continue**.
3. If you select **Install for Specific Profiles** to install the sync managed package, set the admin profile access listed in the table. Carefully assign access levels to other profiles to provide additional access to Sync Management.
    
    The table shows the access level required for the admin profile:
    
     
    | Profile | Access Level |
    | --- | --- |
    | Sync\_admin | Sync\_admin |
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_important.png)
    
    Important The profiles in packages behave differently during the package installation. When you install a package that contains profiles, the profile itself is never installed directly in the target org but the behavior varies based on how the package is installed. See [Limitations for Deploying Profiles with Packages](https://help.salesforce.com/s/articleView?id=000380781&type=1&language=en_US).
4. To install the Consumer Goods Cloud Managed package, go to [https://sf-industries.my.salesforce-sites.com/cgcloud](https://sf-industries.my.salesforce-sites.com/cgcloud).
5. To map user profiles with an access level, select **Install for Specific Profiles**, and click **Continue**.
    
    The table shows the access level required for each profile.
    
      
    | Profile | Access Level | Comments |
    | --- | --- | --- |
    | CGCloud\_Batch\_User | CGCloud\_Batch\_User |   |
    | CGCloud\_User\_Profile\_Non\_Sales | CGCloud\_User\_Profile\_Non\_Sales |   |
    | CGCloud\_User\_Profile\_Standard | CGCloud\_User\_Profile\_Standard | Applicable to only the customers that started to use the Consumer Goods Cloud Managed package in Summer ’24.  |
    | CGCloud\_User\_Profile | CGCloud\_User\_Profile | Applicable to only the customers who started to use the Consumer Goods Cloud Managed package before Summer ’24. |
6. To provide access to custom profiles, manually map each custom profile with the required access level.

#### See Also

- [Installed Packages](https://help.salesforce.com/s/articleView?id=xcloud.distribution_installed_packages.htm&type=5&language=en_US)
- [Permission Sets and Profile Settings in Packages](https://developer.salesforce.com/docs/atlas.en-us.packagingGuide.meta/packagingGuide/distribution_perm_sets_profile_settings.htm)
- [Pre-Installation Tasks for Consumer Goods Managed Packages](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_install_managed_packages_prereqs.htm&release=264.0.0&type=5 "Before you install the managed packages, enable Translation Workbench, Retail Execution, and Apex Approval Lock.")