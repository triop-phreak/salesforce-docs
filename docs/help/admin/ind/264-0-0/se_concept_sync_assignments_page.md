---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12c1d655108d5d68208c8c56ddd8468cab5ec8e949d10b6a8bf25ac9ce1384d1
title: Sync Assignments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_concept_sync_assignments_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_concept_sync_assignments_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8a9c7a2a56f29b3d97f2f00ca294ea60b43b2bfd43e71b558bda2c2f73e3915
description: Sync assignments map users, profiles, and roles to the sync and tracked object configuration they use.
products:
  - Consumer Goods
release: "264"
---
# Sync Assignments

Sync assignments map users, profiles, and roles to the sync and tracked object configuration they use.

Assignments determine the sync configuration and tracked object distribution configuration for a user. Based on the determination rule for the object-mapping algorithm, the correct assignment is fetched from the various levels of configuration capabilities. Each level consists of a sync configuration and a tracked object configuration. You can create assignments between users, profiles, and roles for all levels in the configuration tree. One combination of an assignment in a configuration can’t be mapped to another configuration.

- **[Map Users, Roles, and Profiles](https://help.salesforce.com/s/articleView?id=ind.se_task_sync_map.htm&release=264.0.0&type=5)**  
    Create assignments between users, profiles, and roles for all levels in the configuration tree by using the Assignment page.
- **[Rules for Object Mapping](https://help.salesforce.com/s/articleView?id=ind.se_concept_sync_rules.htm&release=264.0.0&type=5)**  
    The sequence in which the configurations are considered depends on how the configurations are mapped with users, roles, and profiles.
- **[Create a Child Assignment from a Parent Configuration](https://help.salesforce.com/s/articleView?id=ind.se_task_child_config.htm&release=264.0.0&type=5)**  
    You can create child configurations from a parent configuration or from other child configurations.