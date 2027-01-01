---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b4b5b057f73bf26b5f716b00908d991087957738bf4a0adb098c698ed4e4f87e
title: Check the Status of a Streaming Data Transform
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_streaming_transform_check_data_transform_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_streaming_transform_check_data_transform_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 503f709795a38082013aaf704c4f5e0199f76130b33d74ecf8eefa81a4653d0a
description: To monitor the status of a streaming data transform, review its processing metrics.
products:
  - Data 360
release: "264"
---
# Check the Status of a Streaming Data Transform

To monitor the status of a streaming data transform, review its processing metrics.

1. On the Data Transforms tab, click the name of the streaming data transform.
2. Click **Refresh History** to view the number of records processed, failed, and removed.
    
    In some cases, the record count in a target object is less than expected. For example, suppose the streaming data transform instructions are to read a source value formatted as text and to write to a target object field that is formatted as a date. In this case, type conversion fails, and the record isn’t written to the target object. Refresh History reports that the record was processed, but the record doesn’t appear in the target object.
3. If the refresh mode for the source data stream writing to the source object is Full Refresh, the number of records processed is 1+ the number of records in the source object.
    
    Refresh History shows activity only during the time period when the streaming data transform was processing records. If the source object doesn’t contain new or updated records, or if all the new and updated records were filtered out by a `WHERE` clause, the count of records processed is 0. In that case, nothing is displayed in Refresh History.