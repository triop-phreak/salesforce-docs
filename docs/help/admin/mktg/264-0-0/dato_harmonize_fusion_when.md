---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19aa8d38b0cb20b67e6d465d77ca1c5f602930461dbec9ccf2e63fc9a4ce9fc3
title: When to Use Data Fusion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_harmonize_fusion_when.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_harmonize_fusion_when.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de823cd1a3cd9f56528a8457d2bc5a83b55c62df81fa2c08e07740250d188fdd
description: Use data fusion to unify data that doesn’t naturally harmonize by virtue of the data model based on shared dimension values.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# When to Use Data Fusion

Use data fusion to unify data that doesn’t naturally harmonize by virtue of the data model based on shared dimension values.

For example, Ads and Fraud Detection datasets are mapped to a generic data stream type. You want to see a unified dataset with Ads data next to Fraud Detection data. Create a data fusion between them because they both share the Media Buy External Key dimension.

![Example showing External Key dimension](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/harmonize/dato_harmonize_fusion_ex3.png)

![Create fusion of dimensions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/harmonize/dato_harmonize_fusion_ex4.png)

After you set up the data fusion, you can view each dimension to which the fusion was applied with measurements related to the other dimension.

![Viewing fusion results](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/harmonize/dato_harmonize_fusion_ex5.png)

## Additional Use Cases

Because data fusion is transitive, you can also apply a data classification rule to Dimension B, which is already fused with Dimension A. In this case, the classification for B is also applied to A.

![Fusion of dim A and B](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/harmonize/dato_harmonize_fusion_ex6.png)

Data classification is a system-generated data fusion between the Classification Dimension and the dimension to which it’s applied.

![Fusion between Classification and the dim applied to](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/harmonize/dato_harmonize_fusion_ex7.png)

The result is another case of a chain relationship between three dimensions connected by two data fusions, with a linear connection between them.

![Example showing chain relationship between three dimensions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/harmonize/dato_harmonize_fusion_ex8.png)

Data fusion saves you from creating the classification rule for each dimension in a chain of fused dimensions.

You can also apply one data classification to another data classification.

![Applying one data classification to another data classification](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/harmonize/dato_harmonize_fusion_ex9.png)

The first data classification is a system-generated data fusion between Dimension A and the classification dimension applied to it, referred to as A1.

![Showing data fusion between Dimension A and the classification dimension applied to it](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/harmonize/dato_harmonize_fusion_ex10.png)

The second data classification is also a system-generated data fusion between A1 and the new classification dimension applied to it in succession, referred to as B1.

![Adding a second classification](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/harmonize/dato_harmonize_fusion_ex12.png)

The result is another case of three dimensions, connected by two data fusions, with a linear connection between them. B1 classifications also now apply to Dimension A.

![Result is three dimensions, connected by two data fusions, with a linear connection between them](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/harmonize/dato_harmonize_fusion_ex13.png)

Use data fusion in cases where two different classifications must be applied to the same dimension. Create two classification columns within the same classification file that is used in the data classification. Sometimes these classifications aren’t available within the same file or are created by different teams. In that case, you can use this solution for the same effect.