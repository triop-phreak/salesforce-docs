---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac79ac97085d33612feee92a2a8a9e6bccc9e2209840250d13221ff5337b78c7
title: Fusing Data Between Datasets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_harmonize_fusion.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_harmonize_fusion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 642eb181e7cd63c632cb44264088a6ac19ea53039193f4719b38a686c2c75e13
description: Data fusion creates a link between dimensions that don’t already have a data model relationship between them.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Fusing Data Between Datasets

Data fusion creates a link between dimensions that don’t already have a data model relationship between them.

For example, campaign and site dimensions have a data model relationship, whereas campaign and a generic dimension don’t. The link created by the data fusion is based on identical values of the fused dimensions. Values that are similar are viewed with attributes and measurements that are associated with one another. In this example, Dimension A is fused with Dimension B, resulting in a link between the two dimensions.

![Fusion example showing Dim A and B fused and the result link](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/harmonize/dato_harmonize_fusion_ex1.png)

Fusion is a workspace-level setting, so it doesn’t require data stream reprocessing to take effect. It’s created dynamically at run time as part of the query processing, much like calculated measurements and dimensions.

Data fusions in Marketing Cloud Intelligence are transitive. If Dimension A is fused with Dimension B, and Dimension B is fused with Dimension C, then Dimension A is also fused with Dimension C because of their chain relationship. Therefore, the measurements and attributes that are linked to Dimension C are also linked to Dimension A, and vice versa for like values.

![Data fusions show chain relationship](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/harmonize/dato_harmonize_fusion_dims.png)

Additional information about data fusion:

- Data fusion implemented between the same two entities potentially won't work -- for example, two media buy attributes fused with two social element attributes.
- Multiple fusions between the same entities aren’t allowed, but can happen.
- Transitive fusions between entities that already have a data model relationship between them don’t work. For example, Site Name and Conversion Tag already have a relationship between them by virtue of the data model.

- **[When to Use Data Fusion](https://help.salesforce.com/s/articleView?id=mktg.dato_harmonize_fusion_when.htm&release=264.0.0&type=5)**  
    Use data fusion to unify data that doesn’t naturally harmonize by virtue of the data model based on shared dimension values.
- **[Create a Data Fusion](https://help.salesforce.com/s/articleView?id=mktg.dato_harmonize_fusion_create.htm&release=264.0.0&type=5)**  
    Create a data fusion to link two datasets with a shared dimension together.
- **[Applying Filters to Fused Dimensions](https://help.salesforce.com/s/articleView?id=mktg.dato_harmonize_fusion_filters.htm&release=264.0.0&type=5)**  
    When applying a filter to fused dimensions, the filtering impacts the datasets associated with all the fused dimensions.