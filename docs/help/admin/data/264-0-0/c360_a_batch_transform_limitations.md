---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e88200e131a00419a26e3fb97f462bca21b4dd22e65418c3446a3604d3bfd3c0
title: Batch Data Transforms Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_batch_transform_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a87a63e6bd7c4db6415ccbc9953524da6b945ea740160a3fdec5b2575df1f17
description: Batch data transforms have the following limitations.
products:
  - Data 360
release: "264"
---
# Batch Data Transforms Limitations

Batch data transforms have the following limitations.

- You can have up to five transform definitions combined for one batch transform.
- You can’t use the same data object for both input and output nodes.
- You can't write multiple transforms to the same object. However, definitions within the same transform can write to the same object.