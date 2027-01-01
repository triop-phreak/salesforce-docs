---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1818f0fc81042620722491766eaf5863e160f8d1b672ff06c1ff420529264ec
title: Add Input Data to a Batch Data Transform
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_transform_add_input_node.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_transform_add_input_node.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: edbafc60cb825286eddce344d4a2c1c18b176d3b69f2e99e76f57b3c6e68a1d4
description: Create an input node for each dataset that you want to add to the batch data transform. The batch data transform creates an input node when you create a transform by using a data object, but to add more data, you add another node.
products:
  - Tableau Next
release: "264"
---
# Add Input Data to a Batch Data Transform

Create an input node for each dataset that you want to add to the batch data transform. The batch data transform creates an input node when you create a transform by using a data object, but to add more data, you add another node.

1. From the **Data Transforms** section, select the data transform that you want to update.
2. In the canvas, click **\+ Add Data**.
3. Select the input data from the data objects list, and then select the columns to include.
    
    The list is automatically filtered to the transform's source workspace. To find a specific data object, you can further filter by dataspace or workspace, or search by name.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)
    
    Note You can't mix Data Lake Objects (DLOs) and Data Model Objects (DMOs) as inputs to the same Data Transform. If you select DMOs, they must all belong to the same dataspace.
    
    ![Add an input node to a Batch Data Transform](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_transform_add_input_node_columns.png)
4. Click **Next**.
    
    An input node for each input data selection is added to the canvas.