---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90551b1e746e4dc69288c0a513564b224b0d31552a96a8ea8357bff07d741137
title: Create a Profile for an Omnistudio Guest User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_sharing_rules_for_digital_experience_guest_users_7680_std.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_sharing_rules_for_digital_experience_guest_users_7680_std.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9cf93618492243c2b96240660b603fe4c81ef3bb524b16e14776817643feb22
description: Configure a profile to grant guest users access to specific features such as Save for Later.
products:
  - Omnistudio
release: "264"
---
# Create a Profile for an Omnistudio Guest User

Configure a profile to grant guest users access to specific features such as Save for Later.

1. From Setup, find and select **All Sites**.
2. Open the site for which you want to create a guest user profile and click the **Builder** link next to it.
3. Click the gear icon to open the Settings pane. You see the General tab for general settings.
4. Click the profile link in the Guest User Profile section. It's usually named <Your Site Name> Profile.
5. Click **Edit** and in the General User Permissions section, select the **Enables consumers and partners to execute OmniScripts, DRs, Cards through a Community or off platform** checkbox.
6. In the Standard Object Permissions section, select **Read** and **View All Fields** for these objects:
    
    - Omni Processes
    - Omni Process Compilations
    - Omni Process Elements