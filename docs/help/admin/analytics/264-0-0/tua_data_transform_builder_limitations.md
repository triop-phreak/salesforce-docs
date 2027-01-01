---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f57f39799dc2c313847e6ac8a67fdf67c4069dc4cab9571f701251607b01a644
title: Batch Data Transforms Limitations in Tableau Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_transform_builder_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_transform_builder_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5d33af3fedf9abe5a4b89a311bafdc596d41f2130a0b2b78507c7bb970b8d25
description: Batch data transforms have these limitations.
products:
  - Tableau Next
release: "264"
---
# Batch Data Transforms Limitations in Tableau Next

Batch data transforms have these limitations.

- You can't use the same data object for both input and output nodes.
- You can't write multiple transforms to the same object, but definitions within the same transform can write to the same object.
- Multi-Definition Transforms (Merge Records) aren't currently supported in Tableau Next, so a batch transform is limited to a single definition.