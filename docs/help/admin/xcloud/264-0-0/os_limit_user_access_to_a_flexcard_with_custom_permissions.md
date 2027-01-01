---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77addbb0207ef9d1baa679cb93e87e7eb8bb6695b4209e4cbfefd3175819b4c1
title: Limit User Access to a Flexcard with Custom Permissions (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_limit_user_access_to_a_flexcard_with_custom_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_limit_user_access_to_a_flexcard_with_custom_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25db949af81fa13d18fbf4dfa8690fe8b81bdbac0e04993c32c1fca230b9494f
description: For the managed package runtime, limit user access to a Flexcard by assigning custom permissions. Enter a list of custom permissions in the Setup panel of your Flexcard to specify which users can view your Flexcard.
products:
  - Omnistudio
release: "264"
---
# Limit User Access to a Flexcard with Custom Permissions (Managed Package)

For the managed package runtime, limit user access to a Flexcard by assigning custom permissions. Enter a list of custom permissions in the Setup panel of your Flexcard to specify which users can view your Flexcard.

Before you begin, create custom permissions in Setup > Custom Permissions. See

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

[Create Custom Permissions](https://help.salesforce.com/s/articleView?id=platform.custom_perms_create.htm&type=5&language=en_US).

1. From the Flexcard Designer, click **Setup** to open the Setup panel.
2. Enter a comma-separated list of custom permissions in the **Required Permissions** field. For example, if you created custom permissions named `Can_Edit_Policy` and `Can_View_Policy`, enter them as Can\_Edit\_Policy,Can\_View\_Policy.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    If this field is left blank, all users can see the Flexcard. Assigning user permission only affects the Flexcard's visibility in the user interface at runtime and doesn't restrict data access. Data access is managed through field-level security.
3. For the managed package in your org, confirm that the `VlocityRequiredPermissionCheck` Apex Class exists at Setup > Apex Classes. If it doesn't exist, add it as follows:
    
    1. From Setup, in the Quick Find menu, enter apex.
    2. Click **Apex Classes**.
    3. Click **New**
    4. Enter the following Apex code in the **Apex Class** tab:
        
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
    5. Click **Save**.