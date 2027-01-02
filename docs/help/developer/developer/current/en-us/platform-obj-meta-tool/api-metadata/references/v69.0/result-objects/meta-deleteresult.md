---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f4719b785b2f48633e22e6b8f21f974e57ccd41893bf972480fc98b5241a12a
title: DeleteResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/result-objects/meta-deleteresult.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-deleteresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f6e52738d451a492f49e1a30df52361a50de549016f9b51736afc923d9b2880
products:
  - Salesforce Platform
---

# DeleteResult

Contains result information for the `deleteMetadata` call.

## Version

Available in API version 30.0 and later.

## Fields

### errors

- **Type**: [Error](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-error.md)[]
- **Description**: An array of errors returned if the operation wasn’t successful.

### fullName

- **Type**: string
- **Description**: The full name of the deleted component.

### success

- **Type**: boolean
- **Description**: Indicates whether the deletion was successful (`true`) or not (`false`).
