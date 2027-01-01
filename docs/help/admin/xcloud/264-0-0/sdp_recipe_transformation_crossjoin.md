---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2544720aa959ea8496ebe98c6f97908c7446b2ab8214587e7974e3b1492b49f5
title: Cross Join
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_recipe_transformation_crossjoin.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_recipe_transformation_crossjoin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4082d69b8087ac3933d5c941a264291946d74ff984b1353f15f674612d0630c8
description: In Salesforce Data Pipelines, a cross join combines unrelated records and includes all rows from the left (recipe data) and the right. Unlike other joins that use keys to find matches, the cross join pairs every row from one dataset with every row of another dataset (known as the Cartesian Product).
products:
  - Cross Cloud
release: "264"
---
# Cross Join

In Salesforce Data Pipelines, a cross join combines unrelated records and includes all rows from the left (recipe data) and the right. Unlike other joins that use keys to find matches, the cross join pairs every row from one dataset with every row of another dataset (known as the Cartesian Product).

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_tip.png)

Tip When designing a cross join, use the larger dataset first (left) and then join the smaller dataset (right). For example, join a:

- 10,000-row dataset (left) with a 1,000-row dataset (right)
- 20,000-row dataset (left) with a 500-row dataset (right)
- 40,000-row dataset (left) with a 250-row dataset (right)
- 100,000-row dataset (left) with a 100-row dataset (right)

Example

A company sells products at various locations. To assist with stock tracking, use a cross join to combine the product and store datasets to find all the possible pairs of product and store.

Consider the following two data streams that feed the recipe’s target dataset. To illustrate how this join combines unrelated records, row number is included for reference but isn’t needed in the data.

![The left data stream shows the row number and product. The right data stream shows the row number and store.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_data_prep_recipe_transformation_crossJoin_dataStreams.png)

After performing the cross join, the recipe produces this target dataset.

![The new dataset contains columns from both data streams.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_data_prep_recipe_transformation_crossJoin_results.png)

Limitations for Cross Join

Because a cross join creates a larger dataset than either of the source datasets, it has some limitations. Keep these points in mind when designing and testing your cross join.

- Only one cross join per recipe
- Cross join results maximum of 10 million
- Left dataset column maximum of 8 and row maximum of 100,000
- Right dataset column maximum of 8 and row maximum of 1,000
- Doesn’t support mulit-value columns

#### See Also

- [Join Node: Add Related Columns of Data to the Recipe](https://help.salesforce.com/s/articleView?id=xcloud.sdp_recipe_join_data.htm&release=264.0.0&type=5 "Use a join node in Salesforce Data Pipelines to add columns of data from related objects to existing data in a recipe. When working with CRM Analytics datasets and external objects, add a join node on the recipe canvas. When working with Salesforce objects, you can either create a join on the recipe canvas or join the data when you first create your dataset on the Add Input Data screen.")