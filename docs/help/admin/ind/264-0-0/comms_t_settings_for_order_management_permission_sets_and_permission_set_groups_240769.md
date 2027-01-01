---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e57129546bab7ee4245e9bb9b9fa4020f4831e1ac19a4ef9c0e1deb72c192fd9
title: Settings for Order Management Permission Sets and Permission Set Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_settings_for_order_management_permission_sets_and_permission_set_groups_240769.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_settings_for_order_management_permission_sets_and_permission_set_groups_240769.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d547a2911e5a5b552bbc71f9ec32ad6a36fb9901bdf2e4a25bf2c83d9f7ae1f0
description: For some Order Management permission sets and permission set groups, you must configure additional settings for the right object access to be granted, or to avoid issues.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Settings for Order Management Permission Sets and Permission Set Groups

For some Order Management permission sets and permission set groups, you must configure additional settings for the right object access to be granted, or to avoid issues.

## Permission Sets Settings

**OM Execute AdminJobs Run:**

- To avoid issues when deploying this permission set zip file, enable the Translation Workbench. [See how to enable the Translation Workbench](https://help.salesforce.com/s/articleview?id=service.wcc_setup_enable_translation.htm&type=5).

## Permission Set Groups Settings

**SFI\_OMRuntimeUser:**

- In releases Spring '22 and Summer '22, to be able to cancel and amend orders, users assigned this permission set group need Edit and Read access to **Orchestration Plan** object permissions. Configure the Orchestration Plan Edit and Read access in the User Profile settings, in the Custom Object Permissions. [See how to Edit Object Permissions in Profiles](https://help.salesforce.com/s/articleview?id=platform.perm_sets_object_perms_edit.htm&type=5).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
    
    Note This SFI\_OMRuntimeUser issue is fixed in release Winter '23. Users on release Winter '23 and later do not need to configure these settings.

## See Also

- [Order Management Sample Permission Set Groups](https://help.salesforce.com/s/articleview?id=ind.comms_t_order_management_sample_permission_set_groups_254103.htm&type=5)