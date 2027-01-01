---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e97cbeaa01b79766bb6b2eacfceb93e9b078c7a9bb85dd38dec3a327b0cabcfb
title: Source Object Schema Modifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_edit_source_object_schema.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_edit_source_object_schema.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72168a1bd062850a23c2b370a93a690b5c7efb619f561504630bcf08eb3cfce4
description: You can modify Data 360 source object schema on the Data Stream details page. All changes are applied to future data imports. To apply logic retroactively, pull from the source and ingest into Data 360.
products:
  - Data 360
release: "264"
---
# Source Object Schema Modifications

You can modify Data 360 source object schema on the Data Stream details page. All changes are applied to future data imports. To apply logic retroactively, pull from the source and ingest into Data 360.

These actions are supported for each connector.

      
| Action Type | Field Type | CRM Connector | S3 Connector with Source Headers | S3 Connector Without Source Headers | Marketing Cloud Engagement Data Extension Connector | Web SDK |
| --- | --- | --- | --- | --- | --- | --- |
| Add | Source Field | X | X | X | X | X |
| Add | Formula Field | X | X | X | X | X |
| Update | Formula Field | X | X | X | X |   |
| Disable | Source Field | X | X |   |   |   |
| Disable | Formula Field | X | X |   |   |   |
| Re-enable | Source Field |   | X |   |   |   |

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_important.png)

Important When editing a source object schema in Data 360, consider these behaviors.

- If a source object doesn’t have a header, only Add and Update actions are supported. To maintain proper ordering based on column index, add new fields to the end of the file.
- Marketing Cloud Engagement data extensions don’t support the Remove Field action. Removing fields from the data extension in Engagement causes data to be inaccurate.
- After the Engagement data extension is configured in Data 360, don’t change the schema. Data 360 doesn’t support schema changes.

For more information on disabling data stream fields, refer [Disable a Data Stream Field](https://help.salesforce.com/s/articleView?id=data.c360_a_disable_data_stream_fields.htm&release=264.0.0&type=5 "If a field is no longer required in a data stream, you can disable it. Disabling a field removes it from the data stream, and no new data is ingested. You can’t assign the name of a disabled field to a new field.").

- **[Add a Formula Field](https://help.salesforce.com/s/articleView?id=data.c360_a_add_action.htm&release=264.0.0&type=5)**  
    After you create your schema in Data 360, you can add formula fields.
- **[Add a Source Field](https://help.salesforce.com/s/articleView?id=data.c360_a_add_new_source_fields.htm&release=264.0.0&type=5)**  
    After your schema is created in Data 360, you can add source fields to the data stream as needed. When you add a field to an object in a connected Salesforce CRM org, make sure that the correct permissions are set for the field.
- **[Disable Source Fields](https://help.salesforce.com/s/articleView?id=data.c360_a_disable_action.htm&release=264.0.0&type=5)**  
    After your schema is created you can disable source fields as needed.
- **[Update a Schema](https://help.salesforce.com/s/articleView?id=data.c360_a_update_action.htm&release=264.0.0&type=5)**  
    After your schema is created in Data 360, update formula fields or source fields as needed.