---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 865a2f2ca688ff9943ae1bb1b676a849ba0495bbfc32ff2837fa06847d21e86b
title: Bulk API Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/asynch-api-reference.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-reference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 215896349f5978fbf44348c40d2605f4270111d3dc37c962b4cc2012ee740f25
products:
  - Salesforce Platform
---

# Bulk API Reference

These are the supported resources for the Bulk API, as well as the details on errors and processing limits.

For information about Bulk API job and batch lifespan, batch allocations, and other limits, see Bulk API and Bulk API 2.0 Limits and Allocations in the *Salesforce Developer Limits and Allocations Quick Reference*.

-   **[Schema](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-reference-schema.md)**  


    The Bulk API service is described by an XML Schema Document (XSD) file.

-   **[JobInfo](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-reference-jobinfo.md)**  


    A job contains one or more batches of data for you to submit to Salesforce for processing. When a job is created, Salesforce sets the job state to `Open`.

-   **[BatchInfo](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-reference-batchinfo.md)**  


    A BatchInfo contains one batch of data for you to submit to Salesforce for processing.

-   **[Errors](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-reference-errors.md)**  


    Operations that you perform with Bulk API can trigger error codes. This list shows the most common error codes and the Bulk API action that possibly triggered them.


