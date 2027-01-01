---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c33ab16aa9a2dbf0f390d1341cb940ed0f149be6b166b026e2dc7ef72fd5c40
title: Clone Referenced Assets and Dependencies in a Tableau Next Workspace
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_tua_clone_ref.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_clone_ref.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4615c25d1b443c81940736471c3f68e1525b12062e3b74621492c003f34064f
description: You can now clone semantic data models and referenced assets inside a Tableau Next workspace. When you clone these assets, copies go in your current workspace and you become the owner of the copies. Related dependencies get added automatically as references to your workspace, saving you manual setup time. A referenced asset is any asset added to a workspace that didn't originally create it, and acts as a pointer to the asset owned in another workspace.This action gathers all related, necessary assets for further analysis.
products:
  - Cross Cloud
release: "262"
---
# Clone Referenced Assets and Dependencies in a Tableau Next Workspace

You can now clone semantic data models and referenced assets inside a Tableau Next workspace. When you clone these assets, copies go in your current workspace and you become the owner of the copies. Related dependencies get added automatically as references to your workspace, saving you manual setup time. A referenced asset is any asset added to a workspace that didn't originally create it, and acts as a pointer to the asset owned in another workspace.This action gathers all related, necessary assets for further analysis.

For example, you can clone a referenced dashboard in a workspace. Your workspace then contains a copy of that dashboard and references to all visualizations used in the dashboard. When cloning a semantic data model, the different data objects in the semantic data model are added to the workspace.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**How:**In a Tableau Next workspace, select **Clone** from the asset’s action menu.

![Clone option for semantic model](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/analytics/rn_tua_clone.png)

#### See Also

- [_Salesforce Help_: Create or Add an Asset in a Workspace](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_asset.htm&language=en_US)