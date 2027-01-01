---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 091a9ec19e26eaec9d594664ac69149e907ca35d0306e7592d863a260bdf0f78
title: Create a Custom Data Model Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_custom_data_model_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_custom_data_model_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a3c1b7f5a9784e0d16f05b6d4a6ee8a7a6242ae2a6072b50e6aabb007b10889
description: If a standard data model object doesn’t meet a business need, you can create a custom data model object (DMO) to store information that is unique to your business. You can create a custom data model object from an existing DMO, from a file, or from scratch.
products:
  - Data 360
release: "264"
---
# Create a Custom Data Model Object

If a standard data model object doesn’t meet a business need, you can create a custom data model object (DMO) to store information that is unique to your business. You can create a custom data model object from an existing DMO, from a file, or from scratch.

1. On the Data Model tab, click **New**.
    
    ![new customer data model object](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/Custom_DMO_Dec2022.png)
2. Select the method of creation, in this case, select **New**.
3. Click **Next**.
4. Enter the details for Object Label, Category, and Object Description.
    
    The Object API Name is auto-filled. The Data Source, Data Source Object, and Internal Organization fields are also added.
    
    The Object API Name must be unique across standard and custom DMOs, excluding the ssot\_\_ prefix.
5. To add a field, click **Add Field**.
    1. Enter the details for Field Label, Field API Name, and Data Type.
    2. Select a primary key field.
    3. Optionally, enable value suggestion for the field.
6. Click **Save**.

You can now use your custom DMO.

#### See Also

- [_Salesforce Help_: Use Value Suggestions in Segmentation](https://help.salesforce.com/s/articleView?id=data.c360_a_suggested_values_in_segments.htm&release=264.0.0&type=5 "You can enable value suggestions for data model object (DMO) fields if the data type is Text. Enable or deactivate the feature in the DMO record home. You can enable value suggestions for up to 500 attributes for your entire org. It can take up to 24 hours for suggested values to appear.")
- [_Salesforce Help_: Data Lineage Fields](https://help.salesforce.com/s/articleView?id=data.c360_a_data_lineage_fields.htm&release=264.0.0&type=5 "Data 360 adds fields to a data object to capture data source details.")