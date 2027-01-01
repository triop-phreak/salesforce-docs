---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38d151fa386390a366c27a628adb2f8aeb4b21500f7d4e7f5007b1b7c04b2fc8
title: Create a Profile for an Omnistudio Standard User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_an_omnistudio_permission_set_group_for_standard_read_only_users_6591_mp.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_omnistudio_permission_set_group_for_standard_read_only_users_6591_mp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf81149a535738bf12a5f7efced65a5cb58c665f79c37073d362b0cfd42862c0
description: Depending on how you configure roles and sharing rules, your Omnistudio user can access specific features that are restricted. We recommend that only users with the Omnistudio license have access to the designers and perform actions such as building business processes. After creating an Omnistudio user assigned to the Omnistudio license, create a profile to enforce this limitation.
products:
  - Omnistudio
release: "264"
---
# Create a Profile for an Omnistudio Standard User

Depending on how you configure roles and sharing rules, your Omnistudio user can access specific features that are restricted. We recommend that only users with the Omnistudio license have access to the designers and perform actions such as building business processes. After creating an Omnistudio user assigned to the Omnistudio license, create a profile to enforce this limitation.

Before You Begin

[Create a Permission Set for an Omnistudio Standard User](https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_omnistudio_standard_read_only_user_profile_6725_mp.htm&release=264.0.0&type=5 "Provision access for users who build and run Omnistudio components.")

To create a profile for a standard user, complete these tasks.

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Next to the Standard User profile name, click **Clone**.
3. Enter a profile name, such as Omnistudio Standard User Profile and save your changes.
4. Click **Edit**.
5. Scroll down to the Standard Object Permissions section and make sure that you provide Read, View All Records, and View All Fields accesses for these objects. If you're intending for this profile to be used by designers who create Omnistudio components, provide create, read, update, and delete accesses.
6. Repeat these tasks for these objects.
    
    - Omni Processes
    - Omni Process Compilations
    - Omni Process Elements
    - Omni Data Transformations
    - Omni Data Transformation Configs
    - Omni Data Transformation Items
    - Omni UI Cards
    - Omni UI Card Configs
    
    For Omnistudio sObject descriptions, see [Omnistudio sObject Descriptions](https://help.salesforce.com/s/articleView?language=en_US&id=xcloud.os_omnistudio_sobject_descriptions.htm&type=5).