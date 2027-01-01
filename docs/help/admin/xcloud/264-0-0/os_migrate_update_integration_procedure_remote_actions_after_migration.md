---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9db62de86ef9b42e6ea8cf2ffd2e99eb2f06b840af56957f29ee7004865a5d32
title: Update Remote Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_migrate_update_integration_procedure_remote_actions_after_migration.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_migrate_update_integration_procedure_remote_actions_after_migration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8610bb9f6f3a57fc350a23c74b3128a6d0043e714bbd12241d507a60ac9facd8
description: To ensure that remote actions work as expected after you migrate from Omnistudio for Managed Packages to Omnistudio, update any Apex classes used in remote actions with the correct syntax.
products:
  - Omnistudio
release: "264"
---
# Update Remote Actions

To ensure that remote actions work as expected after you migrate from Omnistudio for Managed Packages to Omnistudio, update any Apex classes used in remote actions with the correct syntax.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

In custom runtime, you implement the `VlocityOpenInterface` class in any Apex class that uses remote actions.

In standard runtime, you implement the `System.Callable` class.

1. Replace any instances of `VlocityOpenInterface` with `Callable`.
2. Add this code to the class.
    
    ```
    public Object call(String action, Map<String,Object> args)
    {
        Map<String,Object> inputMap = (Map<String,Object>)args.get('input');
        Map<String,Object> outMap = (Map<String,Object>)args.get('output');
        Map<String,Object> options = (Map<String,Object>)args.get('options');
    
        return invokeMethod(action, inputMap, outMap, options);
    }
    ```