---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5707b4fb2c9f537d2b1ab45c0cfe3ab92ff62ba123a946a8b8200c154b648a7e
title: Control Access to Your Customized Features or UI Elements in Enterprise Sales Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/control_access_to_your_customized_features_or_ui_elements_in_enterprise_sales_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.control_access_to_your_customized_features_or_ui_elements_in_enterprise_sales_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7414f1b466eaa4a0c786677e4e889c5ae66e2bce01ac08b856a81d7b1148686
description: Create custom permissions to manage user access to functionalities or customized UI components in ESM.
products:
  - Communications
release: "264"
---
# Control Access to Your Customized Features or UI Elements in Enterprise Sales Management (Managed Package)

Create custom permissions to manage user access to functionalities or customized UI components in ESM.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions |

To create new custom permissions, see [Create Custom Permissions](https://help.salesforce.com/s/articleView?id=platform.custom_perms_create.htm&language=en_US).

The checkPermission API doesn’trecognize custom permissions that you’ve created as they are different from the custom permissions included with the ESM managed package. To ensure proper permission management, you must write a custom Apex code to invoke the [FeatureManagement.checkPermission](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_System_FeatureManagement.htm#apex_System_FeatureManagement_checkPermission) API. Then, invoke this custom Apex method from your customized UI to determine whether the user has the required permissions.

Here's a sample Apex code.

```
public static Map<String, Boolean> checkCustomPermissions(List<String> permissionList) {
        Map<String, Boolean> result = new Map<String, Boolean>();
        if(permissionList == null || permissionList.isEmpty()) {
            return result;
        }
        for (String permissionName : permissionList) {
            try{
                boolean isPermissionAllowed = FeatureManagement.checkPermission(permissionName);
                result.put(permissionName, isPermissionAllowed);
            }catch(Exception ex) {
                System.debug('Permission check failed for: ' + permissionName + '. Error: ' + ex.getMessage());
                result.put(permissionName, false);
            }
        }
        return result;
}
```