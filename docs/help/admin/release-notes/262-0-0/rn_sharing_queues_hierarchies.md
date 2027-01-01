---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da01cd1bf0cbb01b75fa785b5707a286492dc775e25c3a25b41372988c873783
title: Choose Whether to Grant Access Using Role Hierarchies for Queues
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_sharing_queues_hierarchies.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sharing_queues_hierarchies.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9133b16313ac838293fba35269205c22920444547a6cf5f8bd0054dc5379a08
description: Use the new Grant Access Using Hierarchies setting to restrict record sharing to only specified queue members. Previously, records shared with a queue were always shared with the queue members’ superiors in the role hierarchy. This setting provides greater control over your users’ record access and prevents superiors from receiving unnecessary email notifications.
products:
  - Cross Cloud
release: "262"
---
# Choose Whether to Grant Access Using Role Hierarchies for Queues

Use the new Grant Access Using Hierarchies setting to restrict record sharing to only specified queue members. Previously, records shared with a queue were always shared with the queue members’ superiors in the role hierarchy. This setting provides greater control over your users’ record access and prevents superiors from receiving unnecessary email notifications.

**Where:** This change applies to Lightning Experience and Salesforce Classic in Contact Manager, Group, Essentials, Professional, Enterprise, Performance, Unlimited, Developer, and Database.com editions.

**How:** From Setup, go to Queues. Create a queue or select an existing one. Select or deselect the **Grant Access Using Hierarchies** setting, and then save your changes.

The Grant Access Using Hierarchies setting is enabled by default in existing queues and disabled by default in new queues. To control the default value of this setting, select or deselect the org-level setting **Grant access using hierarchies by default in new queues** on the Sharing Settings page. This setting doesn’t affect existing queues, and you can still modify the individual Grant Access Using Hierarchies setting on queues.

#### See Also

- [_Salesforce Help_: Create Queues](https://help.salesforce.com/s/articleView?id=service.setting_up_queues.htm&language=en_US)