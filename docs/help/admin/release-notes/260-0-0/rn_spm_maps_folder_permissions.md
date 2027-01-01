---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a05862b78698c3e6909c37ba59c93fac2b554a407b30e479183a037533a70d4e
title: Control Access to Layers and Folders in Salesforce Maps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_spm_maps_folder_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_spm_maps_folder_permissions.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77699c38d0861e66d57e8395d6586c10ffae93d75c50ebb1bb055dece9238f22
description: Folder permissions are centralized to make sure access control is consistent. Salesforce Maps automatically hides layers within restricted folders from search results, Recents lists, and Plot on Load. Also, new capacity limits are in place to optimize performance and to make sure that users only interact with authorized data.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Control Access to Layers and Folders in Salesforce Maps

Folder permissions are centralized to make sure access control is consistent. Salesforce Maps automatically hides layers within restricted folders from search results, Recents lists, and Plot on Load. Also, new capacity limits are in place to optimize performance and to make sure that users only interact with authorized data.

**Who:** The following permission sets now include access: Advanced, CommunityLogins, CommunityNamedUser, LiveAdmin, MapsAdmin, MapsUser, SFMaps, TerritoryPlanning, and TerritoryPlanningForSalesPlanning.

**Why:** To optimize performance and prevent timeouts, Salesforce Maps now limits folder saves to 2,500 rows and layer search results to 200 rows. Non-admins now view folders only for their subordinates within the role hierarchy.

**How:** Admins control Corporate folders by default, while Personal folders remain private. The role hierarchy determines User folder access. With permission logic now centralized, developers should verify access before creating or cloning layers.