---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32630f23bbaec893a6299f4f8f4081b3063d42eee5d24e394fb055b535f37c58
title: Split a Data Stream Use Case
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_streaming_transform_split.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_streaming_transform_split.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d9c67a797ddb9f31a338aae511e1bfebe1932dbdea986b9825f2554c876c4d1
description: A data stream containing guest checkout information includes profile and engagement data. Split the data so that it can be mapped into separate data lake objects (DLOs), one for profile information and one for engagement.
products:
  - Data 360
release: "264"
---
# Split a Data Stream Use Case

A data stream containing guest checkout information includes profile and engagement data. Split the data so that it can be mapped into separate data lake objects (DLOs), one for profile information and one for engagement.

![Diagram shows one DLO with two data transforms split into two DLOs.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_streaming_transform_split_stream.png)

To split a single data stream into multiple objects, set up multiple data transforms that read from the same source DLO and write to different DLOs.