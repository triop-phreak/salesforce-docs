---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad61643e7e896972809c67e24c02e5a3da85c65421bf8ee207b50b2dfa8c553d
title: Review Guest User Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_guest_user_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_guest_user_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 384cd85fe22a66acdc9db7d991bb9d74d89a15a3f376f7f637a6f98ba21ab27c
description: Learn about guest user access.
products:
  - Security
release: "264"
---
# Review Guest User Access

Learn about guest user access.

- **[API Access Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_api_access.htm&release=264.0.0&type=5)**  
    This control removes the "API Enabled" system permission from unauthenticated guest user profiles.
- **[Record Access Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_record_access.htm&release=264.0.0&type=5)**  
    This setting enforces a mandatory private sharing model for unauthenticated users, so that they can only access records specifically shared with them through dedicated guest user sharing rules.
- **[Guest User Access: Organization-Wide Sharing Default External Access Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_guest_user_access_organization-wide_sharing_default_external_access.htm&release=264.0.0&type=5)**  
    This control sets the most restrictive baseline for record visibility for all external users for org, so that no data is shared by default unless authorized through sharing rules.
- **[Guest User Access: Site Preferences for Guest User Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_guest_user_access_site_preferences_for_guest_user.htm&release=264.0.0&type=5)**  
    This security setting prevents unauthenticated visitors from accessing the full list of registered users, members, and contributors within an Experience Cloud site.
- **[Guest User Access: Site Preferences for Guest Accessing API Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_guest_user_access_site_preferences_for_guest_accessing_api.htm&release=264.0.0&type=5)**  
    This security preference serves as a master gate that determines whether unauthenticated visitors can interact with the underlying Salesforce Connect and public-facing REST endpoints of an Experience Cloud site.
- **[Guest User Access: Site User Visibility Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_guest_user_access_site_user_visibility.htm&release=264.0.0&type=5)**  
    This security setting determines whether users within a specific Experience Cloud site can discover and view the profiles of other members belonging to that same site.