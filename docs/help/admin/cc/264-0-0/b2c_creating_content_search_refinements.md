---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5bf59c9d36e7a15d1096f5818cd5060810aa5f0d82b35d673e08e174ecdd34be
title: Create Content Search Refinements in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_creating_content_search_refinements.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_creating_content_search_refinements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5905dc15f3d8400b0f9c286ea52e2c39f4496d959e44fa73e03e24635eec41e1
description: Specify different search refinement options for the display of content by configuring content search refinements at the library folder level.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create Content Search Refinements in B2C Commerce

Specify different search refinement options for the display of content by configuring content search refinements at the library folder level.

For each refinement, specify sorting mode and direction. If you define multiple refinements, specify the order in which the refinements appear.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Content** | **Library Folders**.
    
    If you see unavailable fields, you have read-only permission. You can browse libraries, search for content assets, and read content asset data. But you can't modify data in these modules. If you have mixed permission to access one module (via different roles), the higher-level access is granted. See your administrator if you require write access.
    
    Libraries, library folders, and content assets are organized in a hierarchy. The hierarchy prescribes that roles with Read or Write access for libraries, library folders, and content assets require the same access level.
2. On the Library Folders page, click **Edit** for the folder that contains the content that requires search refinements.
3. Select the **Search Refinement Definitions** tab.
4. To create a search refinement definition, click **New**.
5. On the New Search Refinement Definition page, provide the requested information:
    - The Attribute ID is the internal ID of the specific attribute and isn't applicable to folder refinements.
    - Refinement type Folder Refinement enables you to sort refinement values (folders) by their explicit position within the parent folder.
    - Cutoff Threshold is the number of refinement groupings to appear before the others are scrollable in the list box. Your developer customizes the template to use this option.
6. Click **Apply**.