---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 120d23bcdc7a3d988e9b35ca990d5083173f8e3b5bef46311ee829797f432944
title: Assign Permissions to Your Site's Guest User Profile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_exp_assign_permissions_to_your_site_s_guest_user_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_exp_assign_permissions_to_your_site_s_guest_user_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4177bb6e7c08ebc4d1e6b6680dc9ccf405eaff837d8c986bdaeadf25c3fe3a9
description: Give unauthenticated visitors to your site limited, read-only access to Revenue Cloud data.
products:
  - Revenue Cloud
release: "264"
---
# Assign Permissions to Your Site's Guest User Profile

Give unauthenticated visitors to your site limited, read-only access to Revenue Cloud data.

1. From Setup, in the Quick Find box, search for and select **All Sites**.
2. From the All Sites page, click **Builder** next to your site.
3. Open site settings, in the General tab, under Guest User Profile, click the profile name.
4. Select System Permissions, click **Edit**, and turn on only the read-oriented permissions your guest experience needs, from the licensed modules that apply.
5. From Tab Settings, set visibility to Default On for the Revenue Cloud tabs guests should see.
6. From Object Settings, enable Read access only for the objects guests need.
7. Save your changes.