---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e3cf9eae7308eb1031aa22770b9bf64bf90472d874f45c89926cea1a3741db9
title: Set Up Sandbox Environments for Permission Set Licenses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_set_up_sandbox_environments_for_permission_set_licenses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_set_up_sandbox_environments_for_permission_set_licenses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d6dc0eead02edeef69aba8e33001125451dde7a1346365b8abfe788b04dc628
description: Depending on your release, set up sandbox environments to test permission set licenses.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Set Up Sandbox Environments for Permission Set Licenses

Depending on your release, set up sandbox environments to test permission set licenses.

The CME managed package supports two types of licenses in an org: managed package licenses and permission set licenses. When you install the managed package in production environments, even if you use permission set license, you receive one managed package license. This license is auto-assigned to the user that installed the package. For all other users, you must assign permission set licenses. However, when you create a sandbox environment, all users in the sandbox are granted access with a site-wide license. Therefore, by default, you can't restrict access to users in a sandbox by not assigning permission set licenses.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_warning.png)

Warning Run these steps only if you want to test permission set licenses in a sandbox environment.

- **[Spring '23 and Later Releases: Set Up Sandbox Environments for Permission Set Licenses](https://help.salesforce.com/s/articleView?id=ind.comms_t_242_set_up_sandbox_environments_for_permission_set_licenses.htm&release=264.0.0&type=5)**  
    To use sandbox environments to test permission set licenses, enable the permission set license testing feature.
- **[Earlier Releases: Set Up Sandbox Environments for Permission Set Licenses](https://help.salesforce.com/s/articleView?id=ind.comms_t_set_up_sandbox_environments_for_permission_set_licenses_243218.htm&release=264.0.0&type=5)**  
    To use sandbox environments to test permission set licenses in Winter '23 and earlier releases, configure your environment by creating a custom setting and running a command.