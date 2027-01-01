---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cda4f1fc324b3991adbfceb3ab8909e45abfafad167c550d2b184e463bdcf94c
title: Elevated Permissions for Non-Admin Users in Shield Extension
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/shield_ext_perms_non_admin.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.shield_ext_perms_non_admin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ade761ada0865a507098462c6dad1f440bec701f16b258218398361c84da7992
description: Let non-admin users access and manage certain features and functionalities that are typically restricted to administrators.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Elevated Permissions for Non-Admin Users in Shield Extension

Let non-admin users access and manage certain features and functionalities that are typically restricted to administrators.

This article provides an overview of the elevated permissions required for certain features in Secure for non-admin users. These permissions are not included in the packaged Permission Sets as they are elevated and must be assigned by an Admin. Own recommends creating a Permission Set called "Secure Elevated Permissions" for easy management. A Permissions Set Group may be created for each user type as well.

    
| system Permission | pea tab | hrp tab | fhe tab | settings tab |
| --- | --- | --- | --- | --- |
| API Enabled | Yes | Yes | Yes | Yes |
| Customize Application | Yes | Yes | Yes | Yes |
| Download AppExchange Packages | Yes | Yes | Not Available | Not Available |
| Manage Custom Permissions | Yes | Not Available | Not Available | Not Available |
| Manage Package License | Yes | Not Available | Yes | Not Available |
| Modify All Data (to run Fill Rates Calculator) | Yes | Yes | Yes | Yes |
| Modify Data Classification | Not Available | Not Available | Not Available | Not Available |
| Modify Metadata Through Metadata API Functions | Yes | Yes | Yes | Yes |
| View Health Check | Not Available | Not Available | Not Available | Not Available |
| Manage Users | Not Available | Not Available | Not Available | Not Available |