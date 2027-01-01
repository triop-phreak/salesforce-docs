---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8aaef4e642b639b3bc4dd61f52e8c9acd8f3aff3eb982fa041be586ff098cbf9
title: Organize Campaign and Segment Folders with Targeted Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_persnl_perms_to_organize_segment_campaign_folders.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_persnl_perms_to_organize_segment_campaign_folders.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72766a7ed8d686232e53d50bbff0d4de28b6b57c4f94a153671a9f2302b191a7
description: Manage campaign and segment folders based on specific campaign and segment permissions instead of relying on a single, high-risk administrative permission. This permission update is more isolated and eliminates cross-entity folder management to protect your dataset structures from accidental modifications. Review and update your custom roles to make sure that your team retains the required folder access under the updated permission structure.
products:
  - Cross Cloud
release: "262"
---
# Organize Campaign and Segment Folders with Targeted Permissions

Manage campaign and segment folders based on specific campaign and segment permissions instead of relying on a single, high-risk administrative permission. This permission update is more isolated and eliminates cross-entity folder management to protect your dataset structures from accidental modifications. Review and update your custom roles to make sure that your team retains the required folder access under the updated permission structure.

**Where:** These changes apply to all Marketing Cloud Personalization editions.

**Who:** This change affects users who manage folders for campaigns and segments. Users need segment-specific permission to manage segment folders and campaign-specific permission to manage campaign folders. Users with dataset configure permissions retain access to manage all folder types.

#### See Also

- [_Salesforce Help:_ User Role Permissions](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_setup_user_role_permissions.htm&language=en_US)