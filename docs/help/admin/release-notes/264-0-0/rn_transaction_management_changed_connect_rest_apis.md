---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e73d5dd2d95c08e4c38476927e1910ba1fdaaa64ea46dbc81f9ed0ffc3660ca
title: Changed Connect REST API in Transaction Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_transaction_management_changed_connect_rest_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_transaction_management_changed_connect_rest_apis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54d52600d6c989247ed28a87dda772247652592245fd36253485a4e8517a1165
description: Use the enhanced Read Sales Transaction API to discover available batches, then retrieve only the batches that you need in parallel.
products:
  - Cross Cloud
release: "264"
---
# Changed Connect REST API in Transaction Management

Use the enhanced Read Sales Transaction API to discover available batches, then retrieve only the batches that you need in parallel.

## Changed Connect REST API Request Body

Read Sales Transaction Input

This request body has these new properties.

- `batchIndices`—List of batch indices to fetch. The indices are zero-based. If you include this property, the API returns only the specified batches. This property supports fetching multiple batches in parallel.
- `shouldReturnMetadataOnly`—Indicates whether to return only batch metadata without fetching batch data (`true`) or not (`false`).