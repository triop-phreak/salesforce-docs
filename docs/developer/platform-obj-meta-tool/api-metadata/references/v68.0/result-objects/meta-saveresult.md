---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc4eb6983b2986a50bd7d2ac9e9b8a16d681615f5bc65770d74e36916010d7d9
title: SaveResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/result-objects/meta-saveresult.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-saveresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0bff7030abd3d4bc776d853335e0474bfbdb1be491e5699ac4fb24de30b0cfec
products:
  - Salesforce Platform
---

# SaveResult

Contains result information for the `createMetadata`, `updateMetadata`, or `renameMetadata` call.

## Version

Available in API version 30.0 and later.

## Fields

### errors

- **Type**: [Error](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-error.md)[]
- **Description**: An array of errors returned if the operation wasn't successful.

### fullName

- **Type**: string
- **Description**: The full name of the component processed.

### success

- **Type**: boolean
- **Description**: Indicates whether the operation was successful (`true`) or not (`false`).
