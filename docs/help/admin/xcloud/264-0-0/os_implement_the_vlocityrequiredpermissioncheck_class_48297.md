---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5200727e5c3fa6a2aa2060b64391ebf526799a5612a13b0eed3eaf0eb4ceea9
title: Implement the VlocityRequiredPermissionCheck Class
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_implement_the_vlocityrequiredpermissioncheck_class_48297.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_implement_the_vlocityrequiredpermissioncheck_class_48297.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db0039453c82a326bf9d1239045d3672c3643e3fd3db593d23cb988bf2e6c45d
description: For the DefaultRequiredPermission setting to work, you must implement the VlocityRequiredPermissionCheck class manually because Salesforce handles classes in managed and unmanaged packages differently. This class doesn't work properly if it's included in the Vlocity managed package.
products:
  - Omnistudio
release: "264"
---
# Implement the VlocityRequiredPermissionCheck Class

For the DefaultRequiredPermission setting to work, you must implement the VlocityRequiredPermissionCheck class manually because Salesforce handles classes in managed and unmanaged packages differently. This class doesn't work properly if it's included in the Vlocity managed package.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note

If you're using Omnistudio Spring '22 or greater, and the **Managed Package Runtime** is set to **Disabled**, you don't have to implement this class.

For DefaultRequiredPermission details, see [Omnistudio Data Mapper and Integration Procedure Security Settings](https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_and_integration_procedure_security_settings_48215.htm&release=264.0.0&type=5 "These settings affect Data Mapper and Integration Procedure security.").

1. From Setup, in the **Quick Find** box, type apex.
2. Click **Apex Classes**.
3. Click **New**.
    
    ![On the Apex Class Edit page, the Apex Class tab is selected and the cursor is at line 1. This is where you paste the code.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/apexclassnew.png)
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
5. Click **Save**.