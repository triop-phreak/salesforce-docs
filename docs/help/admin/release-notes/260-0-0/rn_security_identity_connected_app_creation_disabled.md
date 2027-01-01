---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4be8471eb1acfabac4c3bb5cf4b87cde361fd09a617bf8dc0eb8c5893016ca1c
title: Creation of New Connected Apps Is Disabled by Default
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_security_identity_connected_app_creation_disabled.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_identity_connected_app_creation_disabled.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41b26b4b8a67b7e9ecfff2d5cb313b0b888f1f6275e3e9e07c46b41f1996b0e0
description: The ability to create new connected apps is disabled by default for all Salesforce orgs. This change improves security by removing the risks associated with connected apps. This update does not affect any existing connected apps, which will continue to function normally. Also, packaged, existing connected apps that are deployed in a new org aren't affected. We recommend using external client apps for all new integrations and migrating existing connected apps to external client apps.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Creation of New Connected Apps Is Disabled by Default

The ability to create new connected apps is disabled by default for all Salesforce orgs. This change improves security by removing the risks associated with connected apps. This update does not affect any existing connected apps, which will continue to function normally. Also, packaged, existing connected apps that are deployed in a new org aren't affected. We recommend using external client apps for all new integrations and migrating existing connected apps to external client apps.

**Where:** This change applies to Lightning Experience, Salesforce Classic, and all versions of the mobile app in Essentials, Professional, Enterprise, Performance, Unlimited, and Developer editions.

**Why:** This change addresses an ongoing security threat that takes advantage of connected apps. This change encourages the adoption of external client apps, which are a more secure, modern replacement for connected apps.

**How:** With Spring '26, the ability to create connected apps is disabled. The Allow creation of connected apps preference in External Client App Settings is also removed. To enable creation of new connected apps, contact Salesforce Customer Support.

#### See Also

- [_Salesforce Help_: External Client Apps](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm&language=en_US)
- [_Salesforce Help_: Comparison of Connected Apps and External Client Apps Features](https://help.salesforce.com/s/articleView?id=xcloud.connected_apps_and_external_client_apps_features.htm&language=en_US)
- [_Salesforce Help_: Connected App to External Client App Migration](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_to_external_client_app_migration.htm&language=en_US)
- [_Salesforce Knowledge Article_: New connected apps can no longer be created in Spring ‘26](https://help.salesforce.com/s/articleView?id=005228017&type=1&language=en_US)