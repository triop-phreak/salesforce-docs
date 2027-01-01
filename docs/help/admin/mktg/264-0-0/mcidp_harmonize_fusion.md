---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be2f208921f6e3d7f667322d7960c940d58046fec44758e19210674549a90e90
title: MDP Fusing Data Between Datasets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_harmonize_fusion.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_harmonize_fusion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0742d47c01fe06a2af9c0ffe2c80d3ca257b591b328ed30f7ff007041a888b32
description: Data fusion creates a link between dimensions that don’t already have a data model relationship between them.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Fusing Data Between Datasets

Data fusion creates a link between dimensions that don’t already have a data model relationship between them.

For example, campaign and site dimensions have a data model relationship, whereas campaign and a generic dimension don’t. The link created by the data fusion is based on identical values of the fused dimensions. Values that are similar are viewed with attributes and measurements that are associated with one another. In this example, Dimension A is fused with Dimension B, resulting in a link between the two dimensions.

![Fusion example showing Dim A and B fused and the result link](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/dato_harmonize_fusion_ex1.png)

Fusion is a workspace-level setting, so it doesn’t require data stream reprocessing to take effect. It’s created dynamically at run time as part of the query processing, much like calculated measurements and dimensions.

Data fusions in MDP are transitive. If Dimension A is fused with Dimension B, and Dimension B is fused with Dimension C, then Dimension A is also fused with Dimension C because of their chain relationship. Therefore, the measurements and attributes that are linked to Dimension C are also linked to Dimension A, and vice versa for like values.

![Data fusions show chain relationship](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/dato_harmonize_fusion_dims.png)

Additional information about data fusion:

- Data fusion implemented between the same two entities potentially won't work -- for example, two media buy attributes fused with two social element attributes.
- Multiple fusions between the same entities aren’t allowed, but can happen.
- Transitive fusions between entities that already have a data model relationship between them don’t work. For example, Site Name and Conversion Tag already have a relationship between them by virtue of the data model.

- **[MDP When to Use Data Fusion](https://help.salesforce.com/s/articleView?id=mktg.mcidp_harmonize_fusion_when.htm&release=264.0.0&type=5)**  
    Use data fusion to unify data that doesn’t naturally harmonize by virtue of the data model based on shared dimension values.
- **[MDP Create a Data Fusion](https://help.salesforce.com/s/articleView?id=mktg.mcidp_harmonize_fusion_create.htm&release=264.0.0&type=5)**  
    Create a data fusion to link two datasets with a shared dimension together.
- **[MDP Applying Filters to Fused Dimensions](https://help.salesforce.com/s/articleView?id=mktg.mcidp_harmonize_fusion_filters.htm&release=264.0.0&type=5)**  
    When applying a filter to fused dimensions, the filtering impacts the datasets associated with all the fused dimensions.