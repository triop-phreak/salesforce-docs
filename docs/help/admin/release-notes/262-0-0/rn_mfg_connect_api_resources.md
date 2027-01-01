---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c5a4852ca8c4252e9cc4887f842f70579c813244ca7e7b771440783b93b8aba
title: New and Changed Connect REST APIs for Manufacturing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_mfg_connect_api_resources.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mfg_connect_api_resources.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e813dc03d5daffde5b1f0c1682b4c7e701936f73a473819c917dde515dc1c6a7
description: Learn more about the new and changed Connect REST API resources available in Manufacturing.
products:
  - Cross Cloud
release: "262"
---
# New and Changed Connect REST APIs for Manufacturing

Learn more about the new and changed Connect REST API resources available in Manufacturing.

Process additional transactions for product items in manual synchronization scenarios

Make a POST request to the `/connect/inventory/process-additional-transaction` resource.

New request body: Process Addl Txn Input

New response body: Process Addl Txn Output

Manage deallocation of individual serialized products

Use the new `serializedProductIds` field in Inventory Deallocation Location request body.

Target a specific location for inventory deallocation

Use the new `sourceLocationId` field in Inventory Deallocation Location request body.

Gain visibility into instance-level reservations for serialized products

Use the new `instanceReservations` field in Get Inventory Allocation Location Data response body.

Redistribute inventory by deallocating from locations during allocation

Use the new `deallocations` field in Inventory Allocation Item request body.

Allocate specific unbatched serialized products to a location

Use the new `unbatchedSerializedProductIds` field in Inventory Allocation Location request body.

Deallocate with granular control over serialized products at each location

Use the new `deallocations` field in Inventory Deallocation Item request body.