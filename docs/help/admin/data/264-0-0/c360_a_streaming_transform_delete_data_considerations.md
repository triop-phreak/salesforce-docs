---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d2f927b1eb456671d357793ff16c428afb5ed05a198177ca1c9c23cec87a067
title: Considerations for Deleting Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_streaming_transform_delete_data_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_streaming_transform_delete_data_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6dfe1237b8e6489b07597decf312c390aea840246a1355a77770918a3688a9e8
description: Keep the following in mind when you delete data in Data 360.
products:
  - Data 360
release: "264"
---
# Considerations for Deleting Data

Keep the following in mind when you delete data in Data 360.

- You can delete a streaming data transform at any time.
- Deleting a streaming data transform doesn’t affect its source or target objects. Data that was written to the target object remains in the target object.
- If multiple streaming data transforms read from the same source and write to the same target, filtering conditions can be overridden. If a transform contains a `WHERE` clause and others don’t, the unfiltered source data enters the target. If the data source updates and there are changes to corresponding rows in the target that no longer meet the transform’s `WHERE` criteria, then the results from the earlier transforms are removed from the target.
- You can delete ingested data in a source object by submitting the records to delete through the data stream. For more information, see [Delete Ingested Records in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_delete_data_stream_records.htm&release=264.0.0&type=5 "You can delete data ingested into Data 360. Your data stream must have an upsert refresh mode. The deletion process depends on the type of connector that you’re using.").
- If an existing record in a source object is updated so that it no longer matches the `WHERE` filter, that record is deleted from the target object.
- When multiple data transforms write to the same target object, a record isn’t deleted until all data in fields other than the primary key field is deleted. When only the primary key remains, the record is deleted.
- Duplicate primary keys in the source object cause unexpected behavior.