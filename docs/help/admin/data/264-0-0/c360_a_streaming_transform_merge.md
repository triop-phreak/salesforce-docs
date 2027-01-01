---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 784a9af3e45b5250a223e6f97ddbd6d572edc9228e7b4199b498d2728af35b30
title: Merge Multiple Data Streams Use Case
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_streaming_transform_merge.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_streaming_transform_merge.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: abf14b1908d2f0f04f19206efb1c013ef9135153c17a8ad749da5e64b3159bfc
description: The Marketing Cloud Engagement connector in Data 360 uses two profile data streams to ingest data from Marketing Cloud Engagement. Both data streams include the same set of primary keys. When these data streams are mapped directly to the Individual data model object (DMO), duplicate records appear in the DMO. To solve this problem, merge the data streams into one data lake object (DLO) before mapping to the Data 360 data model.
products:
  - Data 360
release: "264"
---
# Merge Multiple Data Streams Use Case

The Marketing Cloud Engagement connector in Data 360 uses two profile data streams to ingest data from Marketing Cloud Engagement. Both data streams include the same set of primary keys. When these data streams are mapped directly to the Individual data model object (DMO), duplicate records appear in the DMO. To solve this problem, merge the data streams into one data lake object (DLO) before mapping to the Data 360 data model.

![Diagram shows two DLOs merged with two transforms into the same target DLO.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_streaming_transform_merge_streams.png)

To merge multiple data streams, set up multiple streaming data transforms that write to the same target DLO.