---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d53369e47dccc315cfc1d2ff5c3e930e98196e80c48eda37085ad6586d5920fe
title: Write the Batch Data Transform Results to a Data Model Object Output Node
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_batch_transform_output_node_dmo.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_output_node_dmo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 716456a581b855b347d9973e58a99bbc2aa9f81dbc5389d69bd6b7fd555014fb
description: Write the results of a batch data transform to an existing data model object or one created through the output node. The object that holds the output is called a transform data model object. You can only write to a transform type data model object within a data transform. You can use a transform type data model object as input to another batch data transform and downstream processes such as identity resolution, calculated insights, and segmentation.
products:
  - Data 360
release: "264"
---
# Write the Batch Data Transform Results to a Data Model Object Output Node

Write the results of a batch data transform to an existing data model object or one created through the output node. The object that holds the output is called a transform data model object. You can only write to a transform type data model object within a data transform. You can use a transform type data model object as input to another batch data transform and downstream processes such as identity resolution, calculated insights, and segmentation.

1. At the end of your batch data transform, click the Add Node button (![Branch Recipe icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_button_add_node.png)) and select **Output**.
    - To use an existing data model object, select **Use Existing**. Select the object to write the results to, and then click **Apply**.
    - To create a new data model object, select **Create New**.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_important.png)
        
        Important
        
        To write results to a DMO output node using a new DMO, select "Create New." If you create a new DMO from the Data Model tab, the DMO will not be available for selection.
2. For the required Object Name field, enter the name of your transform data model object.
    
    ![Data transform with output node selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_batch_transform_output_node_dmo.png)
3. Choose which data model object fields to map to the batch data transform’s fields. Fields that share a name are automatically selected.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note You can't map the system fields, Data Source and Data Source Object. If you edit a transform that has these fields manually mapped, remove them from the output node and save your changes.
    
    1. When you map transform results to an output node, the transform’s currency (ex. USD, INR, GBP) is written to the output’s currency field.
4. Select a column to be the primary key.
    
    You can't select a currency field as a primary key.
5. Select a column to be the fully qualified key (FQK).
    
    To prevent having multiple DMO records with the same primary key value, use a fully qualified key to distinguish between them.

#### See Also

- [_Salesforce Help_: Data Model Objects](https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_objects.htm&release=264.0.0&type=5 "Create, view, and manage data model objects (DMOs). DMOs are fundamental to Data 360. Familiarize yourself with the definitions, concepts, and resources related to DMOs before creating or working with them.")
- [_Salesforce Help_: Data Interpretation with Fully Qualified Keys](https://help.salesforce.com/s/articleView?id=data.c360_a_data_inter_fqk.htm&release=264.0.0&type=5 "Fully qualified keys help to accurately interpret data ingested from different sources. Each data stream is ingested into Data 360 with its specific keys and attributes. When multiple data streams are harmonized into a single data model object (DMO), the various keys can conflict and records can have same key values. Fully qualified keys avoid conflicts by adding key qualifier fields and interpreting the data accurately.")