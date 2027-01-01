---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d8e02c6c21daf2bd8a6a06565f3446e27dc11ba2a4d69b75e9cfde3b427244e
title: CRM Analytics REST API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_bi_analytics_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_analytics_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ee350c29b30a49edd520eae8e1d786cc26fa0f831cb1c49f3d83f182e31645f
description: Using the CRM Analytics REST API, get and update extended metadata files for Data 360 objects and query unsupported features.
products:
  - Cross Cloud
release: "264"
---
# CRM Analytics REST API

Using the CRM Analytics REST API, get and update extended metadata files for Data 360 objects and query unsupported features.

- **[New and Changed CRM Analytics REST API Resources](https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_analytics_api.htm&release=264.0.0&type=5)**  
    These resources are new or have changes.
- **[Changed CRM Analytics REST API Request Bodies](https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_analytics_api.htm&release=264.0.0&type=5)**  
    These request bodies have changes.
- **[Changed CRM Analytics REST API Response Bodies](https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_analytics_api.htm&release=264.0.0&type=5)**  
    These response bodies have changes.

## New and Changed CRM Analytics REST API Resources

These resources are new or have changes.

Describe the extended metadata for the specified Data 360 object

Make a GET request to the new `/analytics/data-cloud-objects/${objectName}/extended-metadata` resource.

New response body: Data Cloud Extended Metadata Output representation

Update the extended metadata for the specified Data 360 object

Make a PUT request to the new `/analytics/data-cloud-objects/${objectName}/extended-metadata` resource.

New request body: Data Cloud Extended Metadata Input representation

Query unsupported CRM Analytics features

Make a POST request to the new `/wave/unsupported` resource.

New response body: Wave Unsupported Features representation

Archive or restore CRM Analytics dashboards and lenses

Make a POST request to the new `/analytics/assets/archive` resource.

New request body: Asset Archival Input representation

New response body: Asset Archival Result representation

## Changed CRM Analytics REST API Request Bodies

These request bodies have changes.

Output Data Cloud Parameters Input

The request body has this new property.

- `convertSecurityPredicate`—Indicates whether to convert the CRMA row-level security predicate to a Data 360 governance policy (`true`) or not (`false`).

## Changed CRM Analytics REST API Response Bodies

These response bodies have changes.

Dataflow Job

The response body has this new property.

- `dataflowVersionId`—The recipe or dataflow version ID this job ran against.

Output Data Cloud Parameters

The response body has this new property.

- `convertSecurityPredicate`—Indicates whether to convert the CRMA row-level security predicate to a Data 360 governance policy (`true`) or not (`false`).

Replicated Field

The response body has these new properties.

- `accessDeniedReason`—The reason why accessibility for replication is denied for this field.
- `accessible`—Indicates whether this field is accessible for replication (`true`) or not (`false`).

Wave Features

The response body has these new properties.

- `dmoCreationEnabled`—Indicates whether the org can create data model objects in Data 360 from CRM Analytics (`true`) or not (`false`).
- `sdmCreationEnabled`—Indicates whether the org can create semantic models in Data 360 from CRM Analytics (`true`) or not (`false`).
- `secPredicateTranslEnabled`—Indicates whether the org has security predicate translations enabled for CRM Analytics writing to Data 360 (`true`) or not (`false`).