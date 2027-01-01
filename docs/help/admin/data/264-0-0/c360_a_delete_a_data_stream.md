---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 776709fda5b04643856ea435d42f0cdb012bce16d76d6e4df791bb22332fbf05
title: Delete a Data Stream
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_delete_a_data_stream.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_delete_a_data_stream.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1cdf05fc3088670d9af108b91daf4c201b2ccd531ba20c9c52eed1082fd3582
description: You can delete a data stream in Data 360 if the connection is no longer needed.
products:
  - Data 360
release: "264"
---
# Delete a Data Stream

You can delete a data stream in Data 360 if the connection is no longer needed.

When you delete a data stream, the underlying data lake object (DLO) containing all the data records provided by that data stream is also deleted. Before you delete the data stream you must free the underlying data lake object of all of its dependencies. Consider the following factors before deleting a data stream:

- The underlying DLO can’t be mapped to a data model object.
- The underlying DLO can't be used in a data transform.
- The data stream can’t be associated with a data kit.

Some connectors support conditional deletion, which means that you can delete the data stream without implicitly deleting the underlying DLO. If you choose a conditional delete for data streams, meaning you plan to retain the DLO, then you aren't bound by the first three factors listed previously. Conditional deletes are supported as long as the following conditions are met:

- The data stream uses S3, Google Cloud Storage, Microsoft Azure Storage, or SFTP connectors.
- A single data stream is being deleted, meaning it’s not a bulk delete operation.
- The data stream wasn't created from a managed package.

1. Go to the Data Streams tab.
2. Select the check box next to the data streams that you want to select for deletion.
3. Click **Delete Data Stream**.
    
    If you choose to delete the underlying DLO, select **Delete the associated data lake object**. This option is supported only for data streams that use S3, Google Cloud Storage, Microsoft Azure Storage, or SFTP connectors.
4. Click **Delete**.