---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8fa3a6c55c332952403b4421ac293dccb3a77502678df8ea2ee7ac29a7961160
title: Use Value Suggestions in Segmentation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_suggested_values_in_segments.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_suggested_values_in_segments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99df36cab82ff3a200de31f029e46a58fbfa58fe4345e50ebff640980f035278
description: You can enable value suggestions for data model object (DMO) fields if the data type is Text. Enable or deactivate the feature in the DMO record home. You can enable value suggestions for up to 500 attributes for your entire org. It can take up to 24 hours for suggested values to appear.
products:
  - Data 360
release: "264"
---
# Use Value Suggestions in Segmentation

You can enable value suggestions for data model object (DMO) fields if the data type is Text. Enable or deactivate the feature in the DMO record home. You can enable value suggestions for up to 500 attributes for your entire org. It can take up to 24 hours for suggested values to appear.

1. In Data 360, click the Segments tab.
2. Select a segment.
3. To use value suggestion when creating segment filters, drag the attribute onto the canvas.
4. Start typing in the Value field for an attribute.
    
    If you don’t see the values in your list yet, start typing the values you’ve already ingested or type values exactly as they appear in your dataset.
    
    Suggested values are retained for 30 days in the suggested values dataset. For attributes with more than 1,000 values, the most frequently occurring 1,000 values in the dataset are displayed alphabetically. This includes both new and old suggested values. Some operators allow you to select multiple values for an attribute. Values with more than 255 characters aren’t available as suggested values, but you can still type them in to filter on them.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note When suggested values are enabled on fields mapped to external objects (See [BYOL](https://help.salesforce.com/s/articleView?id=data.c360_a_data_ingestion_and_modeling.htm&type=5&language=en_US)), charges apply per field every 24 hours.
    
    ![Attribute library with suggested values dropdown showing for first name attribute](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/suggested_values_example.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note
    
    - When the DMO's category is Other, value suggestion is available when the relationships from the Segment On entity to the DMO are one-to-one (1:1) and many-to-one (N:1). Value suggestions aren’t available when the relationships are one-to-many (1:N). The DMO category and relationships are determined while ingesting and mapping your data.
    - Use data newer than 30 days. If the data has been inactive for 30 days, the values don’t appear.

#### See Also

- [_Salesforce Help_: Edit Data Model Object Properties](https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_object_properties.htm&release=264.0.0&type=5 "You can edit Data Model Object (DMO) properties either on the Data Model tab or on the data mapping page.")
- [_Salesforce Help_: Category](https://help.salesforce.com/s/articleView?id=data.c360_a_category.htm&release=264.0.0&type=5 "When creating a data stream, select a category or type of data found in that data stream.")