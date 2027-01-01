---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33fbbfd8af557a852ce2cc7de5a90f019c352510a7d88dc2e07fac9aacd65f0f
title: Limit User Access to a Card Layout in a Managed Package (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_limit_user_access_to_a_card_layout_in_a_managed_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_limit_user_access_to_a_card_layout_in_a_managed_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3bf11650690c377a709ed421fe4b954800880a0fdabad735ca1237aeaca1e2b1
description: For the managed package runtime, in the managed package in your org, the VlocityRequiredPermissionCheck Apex Class must exist in Setup > Apex Classes for the Required Permissions feature to work. The Required Permissions feature enables you to limit user access to a card layout. Enter a list of custom permissions to specify which users can see your layout.
products:
  - Omnistudio
release: "264"
---
# Limit User Access to a Card Layout in a Managed Package (Managed Package)

For the managed package runtime, in the managed package in your org, the `VlocityRequiredPermissionCheck` Apex Class must exist in Setup > Apex Classes for the **Required Permissions** feature to work. The **Required Permissions** feature enables you to limit user access to a card layout. Enter a list of custom permissions to specify which users can see your layout.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Before You Begin

Create custom permissions in Setup > Custom Permissions. See [Create Custom Permissions](https://help.salesforce.com/s/articleView?id=platform.custom_perms_create.htm&language=en_US).

1. From the Vlocity Cards tab, click a card layout to open in the Card Designer.
2. From the Layout panel, enter a comma-separated list of custom permissions in the **Required Permissions** field. For example, if you created custom permissions named `Can_Edit_Policy` and `Can_View_Policy`, enter them as Can\_Edit\_Policy,Can\_View\_Policy.
3. From Setup, in the Quick Find menu, enter apex.
4. Click **Apex Classes**.
5. Search for the `VlocityRequiredPermissionCheck` Apex Class. If it does not exist, continue to the next step.
6. Click **New**
7. Enter the following Apex code in the **Apex Class** tab:
    
    ```
    global class VlocityRequiredPermissionCheck implements Callable
    {
        global Boolean call(String action, Map<String, Object> args)
        {
            if (action == 'checkPermission')
            {
                return checkPermission((String)args.get('requiredPermission'));
            }
            return false;
        }
    
        private Boolean checkPermission(String requiredPermission)
        {
            Boolean hasCustomPermission = false;
            List<String> customPermissionsName = requiredPermission.split(',');
            for (String permissionName : customPermissionsName)
            {
                Boolean hasPermission = FeatureManagement.checkPermission(permissionName.normalizeSpace());
                if (hasPermission == true)
                {
                    hasCustomPermission = true;
                    break;
                }
            }
            return hasCustomPermission;
        }
    }
    ```
8. Click **Save**.