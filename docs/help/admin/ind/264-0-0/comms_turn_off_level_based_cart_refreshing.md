---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57988b209cf3ab28fafc17ae8b1a297089cfe5b7d2d5ff8c9fb738fb173d4d34
title: Turn Off Level-Based Cart Refreshing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_turn_off_level_based_cart_refreshing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_turn_off_level_based_cart_refreshing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9cac80dcfed6c35b0e4d2f2ce68aca82ab38e2a5f411bdbe4c1164d8fe16c64
description: To use the Industries CPQ in LWC, you must disable the setting for the level-based approach to Cart refreshing.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Turn Off Level-Based Cart Refreshing

To use the Industries CPQ in LWC, you must disable the setting for the level-based approach to Cart refreshing.

1. On the Vlocity CMT Administration tab, click **CPQ Configuration Setup**.
2. In the search field, enter LevelBasedApproach.
3. In the LevelBasedApproach row, click the **Action** icon ![The pencil icon to edit or configure](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/productconsole_editbutton.jpg).
4. In the Value column, enter False.
    
    ![The LevelBasedApproach field with the Setup Value set to False](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_levelbasedapproach_edit.png)
5. Click **Save**.