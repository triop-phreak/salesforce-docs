---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d468455e5270c5609d6399970aa7d4c4a87df3bb29de1f81142707d424c0d0f3
title: Uninstall DevOps Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_uninstall.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_uninstall.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e53ab9f33c00ff1e15e5f4603e591a0c4d2a657016b0ef41b7998e96ba5d57ce
description: You can uninstall DevOps Center, if necessary. If you plan to reinstall DevOps Center, don't delete the DevOps Center auth providers. However, if you deleted the auth providers, you can recreate them by re-enabling the DevOps Center preference in Setup.
products:
  - Salesforce Platform
release: "264"
---
# Uninstall DevOps Center

You can uninstall DevOps Center, if necessary. If you plan to reinstall DevOps Center, don't delete the DevOps Center auth providers. However, if you deleted the auth providers, you can recreate them by re-enabling the DevOps Center preference in Setup.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center_setup-264-0-0-production-enus/308a6233-ce3c-4fbd-9e2a-df8ba0305afc/images/icon_important.png)

Important Uninstalling DevOps Center also removes all associated data including, but not limited to, work items, pipeline configuration, and activity history.

It’s important to follow the tasks in order to properly uninstall the DevOps Center package. You must remove some configuration dependencies before you can successfully uninstall the package.

- **[Remove Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.devops_center_uninstall_permsets.htm&release=264.0.0&type=5)**  
    Before you uninstall the DevOps Center package, remove permission set assignments, then delete DevOps Center permissions sets.
- **[Uninstall the DevOps Center Package](https://help.salesforce.com/s/articleView?id=platform.devops_center_uninstall_package.htm&release=264.0.0&type=5)**  
    After you remove the permission set and permission set assignments, you can uninstall the DevOps Center package, which removes the application and all its associated data and objects.
- **[Delete DevOps Center Named Credentials](https://help.salesforce.com/s/articleView?id=platform.devops_center_uninstall_named_creds.htm&release=264.0.0&type=5)**  
    Remove any named credentials associated with DevOps Center, which manage authentication to your development and pipeline environments.
- **[Delete DevOps Center External Client App](https://help.salesforce.com/s/articleView?id=platform.devops_center_uninstall_connected_app.htm&release=264.0.0&type=5)**  
    Delete the DevOps Center external client app so that the app doesn’t appear on App Launcher.
- **[Delete DevOps Center Authentication Providers](https://help.salesforce.com/s/articleView?id=platform.devops_center_uninstall_auth_providers.htm&release=264.0.0&type=5)**  
    Delete the auth providers only if you don’t plan to reinstall DevOps Center. After you’re done with your evaluation, you can delete the DevOps Center auth providers as the last step to remove all installation artifacts from your org. But proceed with caution. You can’t manually recreate them if you change your mind.
- **[Disable DevOps Center Preference](https://help.salesforce.com/s/articleView?id=platform.devops_center_uninstall_disable_pref.htm&release=264.0.0&type=5)**  
    When DevOps Center was installed, a Salesforce admin first enabled DevOps Center. To ensure that DevOps Center can’t be installed or used, you can disable the DevOps Center preference.

#### See Also

- [_Salesforce Security Guide_: Remove User Assignments from a Permission Set](https://help.salesforce.com/s/articleView?id=platform.perm_sets_remove_assignments.htm&type=5&language=en_US)