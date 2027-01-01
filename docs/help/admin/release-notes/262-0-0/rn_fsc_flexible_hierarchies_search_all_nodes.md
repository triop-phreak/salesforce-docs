---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd591ce03a9f0fdb7a4303e10f2d6bef455f3d5160e1322b008676934d79dd51
title: Search All Node Types at Once in Flexible Hierarchies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_fsc_flexible_hierarchies_search_all_nodes.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fsc_flexible_hierarchies_search_all_nodes.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf5632f1a68cad9c1ecb09d1dee16e8ad0b7db4e16cef6566ee1a8571ad606d2
description: Record name searches span all configured entity types in a hierarchy simultaneously. When your hierarchy managers or end users select a result, the entity type filter stays set to All so they can continue navigating without resetting the search. Previously, finding records across entity types required switching the entity type selector between searches.
products:
  - Cross Cloud
release: "262"
---
# Search All Node Types at Once in Flexible Hierarchies

Record name searches span all configured entity types in a hierarchy simultaneously. When your hierarchy managers or end users select a result, the entity type filter stays set to All so they can continue navigating without resetting the search. Previously, finding records across entity types required switching the entity type selector between searches.

**Where:** This change applies to Lightning Experience in Unlimited and Agentforce editions with Agentforce Financial Services (formerly Financial Services Cloud).

**How:** From the App Launcher, find and select **Flexible Hierarchies**. Open a hierarchy and select the Graph View or Grid View. In the search bar, the entity type is set to **All** by default. Enter a search term to find matching nodes across all configured entity types in one pass.