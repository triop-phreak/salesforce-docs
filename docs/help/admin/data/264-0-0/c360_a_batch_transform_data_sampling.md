---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87f0c66327791db5610d83947728d8726bdb56aeb17cf6c100278dae1c7cfa74
title: Data Preview Sampling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_batch_transform_data_sampling.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_data_sampling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82c49365baca7450f6990a22d0f0acc06a4e59cc03605efa9c2adf6239885f59
description: Use data preview sampling to see a more accurate picture of your data at each node in Preview. By widening the sample size and selecting the mode to arrange your data, data sampling helps prevent working without preview data. Select Filtered Rows to isolate specific values.
products:
  - Data 360
release: "264"
---
# Data Preview Sampling

Use data preview sampling to see a more accurate picture of your data at each node in Preview. By widening the sample size and selecting the mode to arrange your data, data sampling helps prevent working without preview data. Select **Filtered Rows** to isolate specific values.

![Canvas with Data Preview Sampling functionality highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_batch_transform_data_sampling.png)

By default, the sample size is set to 2000 and the Sampling Mode is set to the top 2000 rows. This means that Preview shows the first 2000 rows of your data.

1. In an Input node, under Data Preview Sampling, select a **Sample Size**. This is the number of rows to include in preview. By default, the sample size is set to 2000. The Sampling Mode is set to the top 2000 rows.
2. Under Sampling Mode, select the mode that best fits your data. Select A**ll Column Values** to populate a sample when you need to see all column values, such as when creating a bucket. Select **Filtered Rows** to isolate specific values.
3. If you choose the Filtered Rows sampling mode, click the **+** under Filter and choose the column value to filter on. Select the values to include in your filtered results. To include currency fields in a filter, set the currency for the transform. Setting the currency after creating a transform resets the preview.
4. Click **Apply**.