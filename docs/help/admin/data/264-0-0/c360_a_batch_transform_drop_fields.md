---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ffa7f5bf205527ffd71b66aa14127d709f94147365648440453ac4a379334a5c
title: Drop Columns Transformation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_batch_transform_drop_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_drop_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab1a306e323b5d49c127a3e9d2baf0fbc9b10b430428c5e534a3caaba4fde4f4
description: Drop unwanted columns from a batch data transform. For example, you can add a Drop Columns transformation after a Formula transformation to drop input columns used for a calculated column.
products:
  - Data 360
release: "264"
---
# Drop Columns Transformation

Drop unwanted columns from a batch data transform. For example, you can add a Drop Columns transformation after a Formula transformation to drop input columns used for a calculated column.

1. In the Transform node, select the column in the Preview tab.
2. In the Transform toolbar, click the **Drop Columns** button (![Drop Columns button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_button_dropColumns.png)).
    
    The dropped column appears in the Drop Columns step.
3. Alternatively, to keep the columns selected instead of removing them click **Keep**.
4. To include additional columns, enter their label in the Select Columns to Drop/Keep Column.
5. Click **Apply** to add the transformation to the Transform node.
6. To view the canvas, click the **Collapse** button (![Collapse button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_button_collapse.png)).
7. Click **Save**.

From this point forward, dropped columns can’t be used in transformations and nodes. They also no longer appear in Preview.