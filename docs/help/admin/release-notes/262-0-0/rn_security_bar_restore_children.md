---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 282df583abc61745315d13cd76d954636473f3d1972ba607fefa4b164e592185
title: Restore Records with Hierarchical Relationships
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_security_bar_restore_children.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_bar_restore_children.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fda11cdeb1f08e273ebf8d0bb3f600be9f400fd7955c9fde8038317bff1832d2
description: Recover parent records and their related child records in a single, dependency-aware operation to maintain data consistency and reduce recovery time. This capability identifies deleted relationships and uses an interactive tree visualization to help you select specific deleted records for recovery. By maintaining referential integrity, save time and ensure data consistency. This approach reduces Recovery Time Objectives (RTO) by automating the discovery and restoration of child records. This capability ensures that you don’t lose the relationships between the parent and child objects to accurately return data to its previous state.
products:
  - Cross Cloud
release: "262"
---
# Restore Records with Hierarchical Relationships

Recover parent records and their related child records in a single, dependency-aware operation to maintain data consistency and reduce recovery time. This capability identifies deleted relationships and uses an interactive tree visualization to help you select specific deleted records for recovery. By maintaining referential integrity, save time and ensure data consistency. This approach reduces Recovery Time Objectives (RTO) by automating the discovery and restoration of child records. This capability ensures that you don’t lose the relationships between the parent and child objects to accurately return data to its previous state.

**Where:** This change applies to Lightning Experience.

**Who:** To use this feature, your users need the Run Restore permission.

**How:** During the Compare job, the system discovers the record hierarchy.