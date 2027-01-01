---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3924ad831422f924e75f35282099f5ef338184e0905fad60002f830865f719e0
title: MDP Create a Data Fusion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_harmonize_fusion_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_harmonize_fusion_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18c048eddf11fbce61e1dd5d2c8ea0e19df50e8fd692c7f47208f604b4a1ddce
description: Create a data fusion to link two datasets with a shared dimension together.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Create a Data Fusion

Create a data fusion to link two datasets with a shared dimension together.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/images/icon_note.png)

Note You can’t select overarching entities, calculated dimensions, and Web Analytics Page Path dimensions for a data fusion.

1. On the **Harmonize** tab, click **Data Fusion**.
2. Click **Add New**.
    
    ![Panel to create a data fusion](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/dato_harmonize_fusion_create.png)
    
    1. Give the data fusion a unique name (1) and add a description (2).
    2. On the left side, the **Dimension** dropdown (3) lists all the dimensions that are mapped in your workspace. Select the first dimension that you want to create the data fusion for. For example, select Media Buy Key.
    3. After you select a dimension, the Dimension dropdown on the right (4) lists all the dimensions that can be fused with the first dimension. Select the dimension to fuse. For example, select DF Media Buy Key. The **Case-Sensitive** option is selected by default (5). MDP doesn’t perform data fusions on dimensional values that don’t follow the same capitalization rules.
3. Save your work.