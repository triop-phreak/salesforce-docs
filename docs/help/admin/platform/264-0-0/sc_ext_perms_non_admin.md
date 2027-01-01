---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a4deb5884c714b23da3487c43ac2d77edff817981716fd6206838631e05acb8
title: Elevated Permissions for Non-Admin Users in Security Center Extension
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/sc_ext_perms_non_admin.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.sc_ext_perms_non_admin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a843a15a9fc97c8b1ff52ecc52d524ee1d761ff0e18ef9d41f8d010ab2dc8f40
description: Let non-admin users access and manage certain features and functionalities that are typically restricted to administrators.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Elevated Permissions for Non-Admin Users in Security Center Extension

Let non-admin users access and manage certain features and functionalities that are typically restricted to administrators.

This article provides an overview of the elevated permissions required for certain features in Secure for non-admin users. These permissions are not included in the packaged Permission Sets as they are elevated and must be assigned by an Admin. Own recommends creating a Permission Set called "Secure Elevated Permissions" for easy management. A Permissions Set Group may be created for each user type as well.

    
| system Permission | DC Tab | si tab | wsw tab | settings tab |
| --- | --- | --- | --- | --- |
| API Enabled | Yes | Yes | Yes | Yes |
| Customize Application | Yes | Yes | Yes | Yes |
| Download AppExchange Packages | Yes | Not Available | Not Available | Not Available |
| Manage Custom Permissions | Yes | Not Available | Not Available | Not Available |
| Manage Package License | Yes | Not Available | Not Available | Not Available |
| Modify All Data (to run Fill Rates Calculator) | Yes | Yes | Yes | Yes |
| Modify Data Classification | Yes | Not Available | Not Available | Not Available |
| Modify Metadata Through Metadata API Functions | Yes | Yes | Yes | Yes |
| View Health Check | Not Available | Yes | Not Available | Not Available |
| Manage Users | Not Available | Yes | Not Available | Not Available |