---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0013cc0e33c3c1883093fce2f248c51c67e93c820a35d5a279333de2c40388e2
title: UpsertResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/result-objects/meta-upsertresult.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-upsertresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10f22de70a3dc07e0b28f7d8221e7f39c6a332aab40a043b25bac9cd9893baf0
products:
  - Salesforce Platform
---

# UpsertResult

Contains information about the result of the associated `upsertMetadata()` call.

## Version

Available in API version 31.0 and later.

## Fields

### created

- **Type**: boolean
- **Description**: Indicates whether the upsert operation resulted in the creation of the component (`true`) or not (`false`). If `false` and the upsert operation was successful, the component was updated.

### errors

- **Type**: [Error](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-error.md)[]
- **Description**: An array of errors that were returned if the operation wasn't successful.

### fullName

- **Type**: string
- **Description**: The full name of the component that was created or updated if the operation was successful.

### success

- **Type**: boolean
- **Description**: Indicates whether the operation was successful (`true`) or not (`false`).
