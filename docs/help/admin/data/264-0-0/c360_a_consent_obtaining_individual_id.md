---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0fb64a3bae56e7adab996c0c74c1fc2884b8afe4ddcc1814e4b40c0986b16151
title: Obtain an Individual ID
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_consent_obtaining_individual_id.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_consent_obtaining_individual_id.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eaf5e59d84a7b2a7899003d965b63556e0cb6d05e915b7c5772d2b9f87970fa1
description: Learn how to obtain an Individual ID in Data 360.
products:
  - Data 360
release: "264"
---
# Obtain an Individual ID

Learn how to obtain an Individual ID in Data 360.

You can obtain Individual Ids through three different methods: Segmentation, Source System, and Query API.

## Via Segmentation

You can retrieve an Individual ID by creating a segment using any available identifying information as segment filter criteria. This information includes email address, phone number, or first and last name. You can activate your segment to Amazon S3. The published activation file includes the Individual IDs for the segment population.

## Via Source System

When data is mapped to the Individual entity, you must map your imported data customer identifiers to the Individual ID field. This Individual ID field reflects the value from your Data Stream source. You can retrieve Individual IDs by consulting the source systems for your Data Streams.

## Via Query API

You can retrieve an Individual ID by submitting a request to the Query API. Submit requests to the Query API using email address, phone number, or first and last name.

#### See Also

- [_Salesforce Help_: Create and Activate Segments](https://help.salesforce.com/s/articleView?id=data.c360_a_segments.htm&release=264.0.0&type=5 "Use segmentation in Data 360 to break down your data into useful segments to understand, target, and analyze your customers. After you create a segment, you can publish it to an activation target.")
- [_Salesforce Help_: Create a Cloud File Storage Activation Target](https://help.salesforce.com/s/articleView?id=data.c360_a_create_cloud_file_storage_activation_target.htm&release=264.0.0&type=5 "Create an activation target in Data 360 to publish segments and batch data model objects (DMOs) to external file storage activation platforms like Amazon S3, SFTP, Google Cloud Storage (GCS), or Microsoft Azure blob storage.")
- [_Salesforce Help_: Customer 360 Data Model: Individual and Contact Points](https://help.salesforce.com/s/articleView?id=data.c360_a_cloud_information_model_individual_and_contact_points.htm&release=264.0.0&type=5 "When using the Customer 360 Data Model, Data 360 prepares a list of Salesforce-published objects, fields, metadata, and relationships to ensure consistency across applications and business processes. Individual and contact point objects are important concepts for successful and complete data streams.")