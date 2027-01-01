---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9be4cc64e01737a1f055762856e8c712efc4f88782b9cf27177f3ff4e9956fac
title: MDP Applying Filters to Fused Dimensions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_harmonize_fusion_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_harmonize_fusion_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0b9e7c98514be9a2c3113bfce4550ed5c04febac56a98b1edf2bc54740b8c9b
description: When applying a filter to fused dimensions, the filtering impacts the datasets associated with all the fused dimensions.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Applying Filters to Fused Dimensions

When applying a filter to fused dimensions, the filtering impacts the datasets associated with all the fused dimensions.

For example, when filtering on Unit Name “d” (from the generic data stream), values of the Media Buy Name dimension from the Ads data stream are also filtered accordingly.

![Showing results of filtering.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/dato_harmonize_fusion_ex11.png)