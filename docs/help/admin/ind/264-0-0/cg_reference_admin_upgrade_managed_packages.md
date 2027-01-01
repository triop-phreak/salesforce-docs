---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 08a93c91b46df5c56125bfa262379f1917aa67f28d58c7681df5e4b1e947e36b
title: Upgrade the Consumer Goods Cloud Managed Packages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_reference_admin_upgrade_managed_packages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_upgrade_managed_packages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c5fd4db163f8dff26b08bd193120a234a4a0be74be1af691a9448383f02db3f
description: Steps to upgrade the latest Consumer Goods Cloud Mobile Sync and Consumer Goods Cloud Managed packages.
products:
  - Consumer Goods
release: "264"
---
# Upgrade the Consumer Goods Cloud Managed Packages

Steps to upgrade the latest Consumer Goods Cloud Mobile Sync and Consumer Goods Cloud Managed packages.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31968e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31968e60 ">To upgrade the managed package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31968e60 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note Always test Consumer Goods Cloud packages in your sandbox before moving to production. Reproducing issues in a sandbox speeds up the Salesforce support process. Sandboxes are key for upgrade checks, bug fixes, and ensuring compatibility.

To upgrade the Consumer Goods Cloud Managed package, change the Default Language and Default Locale to English (en\_US) for your org.

Remember these points when you upgrade a managed package:

- All existing custom objects that were previously deployed are still deployed. Salesforce prompts you to deploy any new custom objects or previously undeployed custom objects.
- The profile settings for components in a package are editable but not upgradeable. Any changes in the profile settings after releasing the package aren’t included in the upgrade. You must manually update the profile settings after you upgrade the package. In contrast, any changes in the permission set in a package are reflected in the customer org after the customer upgrades the package.

The packages include the latest patch releases. Use these links to install or upgrade to the latest version of the packages.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note Upgrade the Consumer Good Cloud Mobile Sync package to sync the data between Salesforce and mobile devices. If you don’t want to upgrade the sync package, you can skip steps 1 and 2.

1. To upgrade Consumer Goods Cloud Mobile Sync, go to [https://login.salesforce.com/packaging/installPackage.apexp?p0=04tg8000000eFefAAE](https://login.salesforce.com/packaging/installPackage.apexp?p0=04tg8000000eFefAAE).
2. To map user profiles with an access level, select **Install for Specific Profiles**, and click **Continue**.
    
    The table shows the access level required for the admin profile:
    
     
    | Profile | Access Level |
    | --- | --- |
    | CGCloud\_Basic\_Sync\_Admin\_Profile | Sync\_admin |
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_important.png)
    
    Important The profiles in packages behave differently during the package installation. When you install a package that contains profiles, the profile itself is never installed directly in the target org but the behavior varies based on how the package is installed. See [Limitations for Deploying Profiles with Packages](https://help.salesforce.com/s/articleView?id=000380781&type=1&language=en_US).
3. To upgrade the Consumer Goods Cloud Managed package, go to [https://login.salesforce.com/packaging/installPackage.apexp?p0=04tg8000000eR6LAAU](https://login.salesforce.com/packaging/installPackage.apexp?p0=04tg8000000eR6LAAU).
4. To map user profiles with an access level, select **Install for Specific Profiles**, and click **Continue**.
    
    The table shows the access level required for each profile.
    
      
    | Profile | Access Level | Comments |
    | --- | --- | --- |
    | CGCloud\_Batch\_User | CGCloud\_Batch\_User |   |
    | CGCloud\_User\_Profile\_Non\_Sales | CGCloud\_User\_Profile\_Non\_Sales |   |
    | CGCloud\_User\_Profile\_Standard | CGCloud\_User\_Profile\_Standard | Applicable to only the customers that started to use the Consumer Goods Cloud Managed package in Summer ’24.  |
    | CGCloud\_User\_Profile | CGCloud\_User\_Profile | Applicable to only the customers who started to use the Consumer Goods Cloud Managed package before Summer ’24. |
5. To provide access to custom profiles, manually map each custom profile with the required access level.

- **[CG Cloud Managed Package, Mobile App and Beta Release Calendar](https://help.salesforce.com/s/articleView?id=ind.cg_reference_beta_release_calendar.htm&release=264.0.0&type=5)**  
    This schedule outlines our next planned major and patch releases for CG Cloud Managed Packages and the CG Mobile app. It also details our planned beta releases for iOS through Apple TestFlight and for Android through Google Play beta testing and their customer testing windows.
- **[Patch Releases](https://help.salesforce.com/s/articleView?id=ind.cg_reference_patch_releases.htm&release=264.0.0&type=5)**  
    We release patches periodically. Check back here for information about every releas