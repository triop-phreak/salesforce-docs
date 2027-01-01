---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9995fb185d8c3f1affb42ab41f5a59a6659d6a50c0f0448cf418e801ebfd62f
title: Categorize Numeric Field Values into Buckets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_batch_transform_bucket_measure.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_bucket_measure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1eeee946c3ad6e62516cdcd48d61b395d4cebedb6202ba6e3cadc38e87b92f67
description: Use a bucket field to categorize and organize numeric values. For example, to group by region, you can create buckets High, Middle, Low to group numbers of cases per account.
products:
  - Data 360
release: "264"
---
# Categorize Numeric Field Values into Buckets

Use a bucket field to categorize and organize numeric values. For example, to group by region, you can create buckets High, Middle, Low to group numbers of cases per account.

1. In the Transform node, select the measure field in the Preview tab.
2. In the Transform toolbar, click the Bucket button (![Create bucket button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_data_prep_bucket_icon.png)) to define the buckets.
    
    ![The left panel provides options to set the buckets.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_integrate_bucket_measures_edit.png)
3. For Range 1, enter a value and label for the first bucket. Rows with values below the Range 1 value are assigned to this bucket.
    
    ![The Define Range modal is where you specify the bucket label and range.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_integrate_bucket_define_mea_bucket.png)
4. If your bucket field has more than two buckets, click **Add Range>>** to add a middle range.
5. For each additional middle range that you add, enter the range of values and the bucket label. Rows with values greater than or equal to the first value and less than the second value are assigned this bucket.
6. For the final range, enter a value and bucket label. Rows with values greater than or equal to this value are assigned to this bucket.
    
    ![The defined ranges appear in the Bucket modal.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_integrate_bucket_define_mea_ranges.png)
7. To place null values into their own bucket, select **Bucket null values**.
8. Under Show Results In, select whether the buckets should appear in a new field and what should happen to the original field.
9. If you elect to create a field, set the label under Field Label.
10. Click **Apply** to add the transformation to the Transform node. The Preview tab shows the new bucket field.
11. To view the canvas, click the Collapse button (![Collapse button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_button_collapse.png)).
12. Click **Save**.

After you run the batch data transform, you can view the bucket assigned to each row in the bucket field.