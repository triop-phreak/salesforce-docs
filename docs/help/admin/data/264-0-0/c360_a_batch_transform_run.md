---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0a1ba884a26dd48bbf7528bedf36d04daddd160c4dbaf713c0bc2fb7bf795dd
title: Run a Batch Data Transform
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_batch_transform_run.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_run.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de227c55c3d30fc10119f0c95a634e6a5a6ce7de04bd4aa6d83cf424502e8a96
description: Run a batch data transform for the first time to create the data. Run it again to update it with the latest data.
products:
  - Data 360
release: "264"
---
# Run a Batch Data Transform

Run a batch data transform for the first time to create the data. Run it again to update it with the latest data.

Run the transform from the Data Transforms list, or from the builder while you create or edit it.

Do one of the following.

- In the builder, click **Run** in the header.
- Click the **Data Transforms** tab. If the Data Transforms tab isn’t visible, click the **More** tab and select **Data Transforms**. On the Recently Viewed screen, open the row actions menu for the batch data transform, and select **Run Now**.
    
    ![Recently Viewed screen with Run Now picklist option highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_batch_transform_run.png)

- **[Schedule a Batch Data Transform](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_schedule.htm&release=264.0.0&type=5)**  
    To ensure that the most up-to-date data is available by a particular time or to run a job during non-business hours, schedule a batch data transform.
- **[Batch Data Transform Run Types](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_run_types.htm&release=264.0.0&type=5)**  
    A batch data transform runs in either incremental or full mode. During an incremental run, the transform applies only to input data that has been added, updated, or deleted. These changes can occur through a data stream or from the target of another batch data transform that runs incrementally. A full run processes both new and existing data. You can’t configure the run type. The batch data transform selects the run type based on specific criteria.