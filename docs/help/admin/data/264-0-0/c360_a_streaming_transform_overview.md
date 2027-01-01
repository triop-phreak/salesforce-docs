---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac4378824ed5c9b3904ff3ca5f10ff97d8f68845c9d3e97a70aa8b0e5329a448
title: Streaming Data Transforms
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_streaming_transform_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_streaming_transform_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ed467d32782dedd5b170f6ac3b08c9651b97da397939225da136575eb0a56a8
description: A streaming data transform reads one record in a source object, reshapes the record data, and writes one or more records to a target object. The source and target objects must be different objects. A streaming data transform runs continuously as a streaming process, picking up new or changed data.
products:
  - Data 360
release: "264"
---
# Streaming Data Transforms

A streaming data transform reads one record in a source object, reshapes the record data, and writes one or more records to a target object. The source and target objects must be different objects. A streaming data transform runs continuously as a streaming process, picking up new or changed data.

Use a streaming data transform to clean ingested data. Then, map the improved data to the data model.

![Diagram shows the sequence from data ingestion to data transforms to mapping to the data model and writing to target objects](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_streaming_data_transform_overview.png)

- **[Streaming Data Transform Use Cases](https://help.salesforce.com/s/articleView?id=data.c360_a_streaming_transform_use_cases.htm&release=264.0.0&type=5)**  
    These use cases show how you can use streaming data transforms to normalize your data, filter it, and better align it with the Data Cloud data model.
- **[Set Up a Streaming Data Transform](https://help.salesforce.com/s/articleView?id=data.c360_a_streaming_transform_setup.htm&release=264.0.0&type=5)**  
    When you set up a streaming data transform, it reads and processes all records in the source and writes the data to the target object. The source and target objects must be different objects.
- **[Flatten Transcript Files by Using a UDLO Streaming Transform](https://help.salesforce.com/s/articleView?id=data.c360_a_streaming_transform_udlo_flatten_transcripts.htm&release=264.0.0&type=5)**  
    Turn JSON transcript files stored in Salesforce Drive into structured, queryable rows. Create a streaming data transform that uses an unstructured data lake object (UDLO) as its source, downloads the referenced JSON file, and writes each transcript entry as an individual row in the target data lake object.
- **[Join Data in a Streaming Transform](https://help.salesforce.com/s/articleView?id=data.c360_a_join_data_streaming_transform.htm&release=264.0.0&type=5)**  
    Joins enable data augmentation by combining data from two separate streams based on a primary key. In streaming data transformations, \`INNER JOIN\` and \`LEFT JOIN\` clauses in SQL statements are used to combine data from two distinct streams. A join expression consists of two objects: one identifies the object that triggers the streaming transform on update, and the other specifies the object used to evaluate the join.
- **[Create a Target DLO from the Data Lake Objects Tab](https://help.salesforce.com/s/articleView?id=data.c360_a_streaming_transform_create_dlo.htm&release=264.0.0&type=5)**  
    One way to create a new Target Data Lake Object (DLO) is via the Data Lake Objects tab.
- **[Check the Status of a Streaming Data Transform](https://help.salesforce.com/s/articleView?id=data.c360_a_streaming_transform_check_data_transform_status.htm&release=264.0.0&type=5)**  
    To monitor the status of a streaming data transform, review its processing metrics.
- **[Filter Streaming Data Transform Records](https://help.salesforce.com/s/articleView?id=data.c360_a_streaming_transform_use_where_filter_records.htm&release=264.0.0&type=5)**  
    Use the `WHERE` clause in the streaming data transform SQL statement to limit which source object records the streaming data transform reads and processes.
- **[Rebuild Streaming Transform Target Objects](https://help.salesforce.com/s/articleView?id=data.c350_a_rebuild_streaming_transform_target_objects.htm&release=264.0.0&type=5)**  
    Rebuild a streaming transform target object to ensure data consistency.
- **[Considerations for Working with Streaming Data Transforms](https://help.salesforce.com/s/articleView?id=data.c360_a_streaming_transform_considerations.htm&release=264.0.0&type=5)**  
    Considerations for working with streaming data transforms can significantly affect the performance, reliability, and success of your data processing pipeline.
- **[Considerations for Deleting Data](https://help.salesforce.com/s/articleView?id=data.c360_a_streaming_transform_delete_data_considerations.htm&release=264.0.0&type=5)**  
    Keep the following in mind when you delete data in Data 360.
- **[Customer Data Subject Rights in Data Transforms](https://help.salesforce.com/s/articleView?id=data.c360_a_streaming_transform_data_subject_rights.htm&release=264.0.0&type=5)**  
    A customer’s Data Subject Rights relate to the storage and use of their personal data. Data 360 offers tools to support Data Subject Rights in alignment with various data protection and privacy regulations.
- **[Streaming Data Transform Functions and Operators](https://help.salesforce.com/s/articleView?id=data.c360_a_streaming_transform_supported_functions.htm&release=264.0.0&type=5)**  
    You can use these functions and operators in a streaming data transform SQL statement.