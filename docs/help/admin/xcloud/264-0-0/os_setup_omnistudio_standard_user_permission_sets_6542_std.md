---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3739bd9eda2ac22cd7798b5ff3d2aff2e4223a02b971dfc848a1b914a9cc89c7
title: Set Up Permissions for an Omnistudio Standard User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_setup_omnistudio_standard_user_permission_sets_6542_std.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_setup_omnistudio_standard_user_permission_sets_6542_std.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7a3c603ea4d49c370a4d9b727f0016583157cb05c2d208b14c9e5b4922413d5
description: A standard user must be able to view and design Omniscript components. To provide access to a standard user, you use profiles and permission sets.
products:
  - Omnistudio
release: "264"
---
# Set Up Permissions for an Omnistudio Standard User

A standard user must be able to view and design Omniscript components. To provide access to a standard user, you use profiles and permission sets.

- **[Create a Permission Set for an Omnistudio Standard User](https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_omnistudio_standard_read_only_user_profile_6725_std.htm&release=264.0.0&type=5)**  
    Provision access for users who build and run Omnistudio components.
- **[Create a Profile for an Omnistudio Standard User](https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_omnistudio_permission_set_group_for_standard_read_only_users_6591_std.htm&release=264.0.0&type=5)**  
    Depending on how you configure roles and sharing rules, your Omnistudio user can access specific features that are restricted. We recommend that only users with the Omnistudio license have access to the designers and perform actions such as building business processes. After creating an Omnistudio user assigned to the Omnistudio license, create a profile to enforce this limitation.