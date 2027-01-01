---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 26bc8f85c7a02ec4cb7a7c4a2628655b9b466f8705f1ff0f00e539f222e95ae3
title: Applying Filters to Fused Dimensions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_harmonize_fusion_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_harmonize_fusion_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8bf28d5f07913d614ff501d2ffd753cf6e3dae1b247a4747f604b73e8423187
description: When applying a filter to fused dimensions, the filtering impacts the datasets associated with all the fused dimensions.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Applying Filters to Fused Dimensions

When applying a filter to fused dimensions, the filtering impacts the datasets associated with all the fused dimensions.

For example, when filtering on Unit Name “d” (from the generic data stream), values of the Media Buy Name dimension from the Ads data stream are also filtered accordingly.

![Showing results of filtering.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/harmonize/dato_harmonize_fusion_ex11.png)