---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f32adfc2d394ca50d31492334e99aa57c9996e7d82bd86d4cbb91a1e928f28f
title: Assign Permission Sets and Permission Set Licenses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_assign_permission_sets_and_permission_set_licenses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_assign_permission_sets_and_permission_set_licenses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec32900ee5c3137005727b93183f770fda1120a8d46cd4992b3ff60a0605b830
description: To use Communications, Media, and Energy features, assign permission sets and permission set licenses to your users.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Assign Permission Sets and Permission Set Licenses

To use Communications, Media, and Energy features, assign permission sets and permission set licenses to your users.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note Users Migrating from Managed Package License to Permission Set License: To access all industry features, the managed package license is sufficient. However, to restrict the user's functionality, use the permission set license. Also, assigning a permission set license overrides the managed package license for ‌accessibility features. Therefore, you can assign ‌ related permission sets to provide access to specific functionality.

When you assign permission sets to a user, Salesforce automatically assigns the corresponding permission set licenses too. However, if you assign a permission set license, you must manually assign the equivalent permission sets. To ease the transition to permission set licenses, we recommend that you:

- Categorize your users based on their persona.
- Identify and customize the permission sets for each persona.
- Assign these customized permission sets to your users.

See Also:

[Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US).

[Assign a Permission Set License to a User](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_assign.htm&language=en_US).