---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7806daa21bb07c5cee0977a8bfbb7c2b866c8165d3d40fade746e8aa988d903b
title: Changed API Tooling Objects for Batch Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_batch_management_tooling_api_changes.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_batch_management_tooling_api_changes.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5642fe83ac80b3b47601e2cfdb88d6fd8118cda91c058efaa55164301d3c2ec3
description: Learn more about the changed metadata types in Batch Management.
products:
  - Cross Cloud
release: "262"
---
# Changed API Tooling Objects for Batch Management

Learn more about the changed metadata types in Batch Management.

Run service processes by using batch jobs

Use the new `ServiceProcess` value of the existing Type field on the existing BatchJobDefinition object.

Run a service process batch job with Unified Catalog process group

Use the new `UnifiedCatalog` value of the existing ProcessGroup field on the existing BatchJobDefinition object.

Use a file as data source for a batch job

Use the new `File` value of the existing DataSourceType field on the existing BatchDataSource object.