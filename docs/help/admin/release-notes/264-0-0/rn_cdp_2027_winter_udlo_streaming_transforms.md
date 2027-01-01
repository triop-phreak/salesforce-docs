---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 900af5975cd147094b422890f24901bcf32f8d615ea34136bea9a6589ccf335b
title: Ingest Transcript Data with UDLO Streaming Transforms
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2027_winter_udlo_streaming_transforms.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2027_winter_udlo_streaming_transforms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db19e7377c296156c278e82686678c8252dac1423c21abd1b7ca9b00a8f312d0
description: In Data 360, use streaming data transforms to ingest JSON transcript files directly from unstructured data lake objects (UDLOs) backed by Salesforce Drive. Flatten speaker segments into structured rows in your target data lake object to power near-real-time search, retrieval-augmented generation (RAG), and conversation insights for downstream AI workloads.
products:
  - Cross Cloud
release: "264"
---
# Ingest Transcript Data with UDLO Streaming Transforms

In Data 360, use streaming data transforms to ingest JSON transcript files directly from unstructured data lake objects (UDLOs) backed by Salesforce Drive. Flatten speaker segments into structured rows in your target data lake object to power near-real-time search, retrieval-augmented generation (RAG), and conversation insights for downstream AI workloads.

**Where:** This change applies to Data 360 in Lightning Experience in all editions.

**When:** This feature is available starting in December 2026.

**Why:** With streaming transcript transforms, you can:

- Parse unstructured JSON transcripts automatically into structured relational records for analysis and agent grounding.
- Use the `download_file()` SQL function on UDLO file path columns to retrieve file contents securely from Salesforce Drive.
- Apply `JSON_TABLE` syntax in streaming transform definitions to unpack nested speaker arrays into individual rows.

**How:** In Data 360, configure a streaming data transform that reads transcript file paths from your source UDLO and maps flattened JSON speaker entries to your target data lake object.

#### See Also

- [_Salesforce Help_: Considerations for Working with Streaming Data Transforms](https://help.salesforce.com/s/articleView?id=data.c360_a_streaming_transform_considerations.htm&language=en_US)