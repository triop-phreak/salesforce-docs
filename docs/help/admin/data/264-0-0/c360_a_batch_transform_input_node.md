---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c95550374c188018a8dc8f076cebd1ffd0baca437c0e665ae426e34f69fe4d1d
title: Add an Input Node to a Batch Data Transform
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_batch_transform_input_node.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_input_node.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d900b92f8252bf2622f6bbdf491304d35f00f3851b18a9d5f23954e853533a2c
description: Create an input node for each set of data that you want to add to the batch data transform. The batch data transform creates an input node when you initially select your input data, but to add more data you add another node.
products:
  - Data 360
release: "264"
---
# Add an Input Node to a Batch Data Transform

Create an input node for each set of data that you want to add to the batch data transform. The batch data transform creates an input node when you initially select your input data, but to add more data you add another node.

1. From Data Transforms, on the Recently Viewed page, click **New**.
2. In the canvas, click **Add Input Data**.
3. For the batch data transform that you want to modify, from the dropdown menu, select **Edit**.
4. In the canvas, click the Add Data (![Add Data button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_button_add_data.png)) button.
5. Select the input data (1) and then select which columns to include in the batch data transform (2).
    
    ![Add Input Data screen with multiple DLOs selected on the left side and all possible columns to select on the right](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_add_input_data_call_outs.png)
    
    If you select multiple objects, click the Name, API Name, Category, or Location of a specific object to display its columns. To deselect all the columns, deselect **Name**.
6. Click **Next**.
    
    An input node for each input data selection is added to the canvas. If an input source has more than 100 columns, the first 100 columns are shown in Preview. To show more columns, click **Change columns**.