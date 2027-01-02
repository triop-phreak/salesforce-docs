---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 55ef6d58e5d65d1d795a7c6e6bb582b82b5bec646eaf9831054d72de7ea61c90
title: Result Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/result-objects/meta-result-objects.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-result-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec98cfb569a40fe09cd63f1f75211b574a86a3985f260c3f6472f67fa1e8f016
products:
  - Salesforce Platform
---

# Result Objects

Use the following objects to get the results of your [file-based](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-file-based-calls-intro.md) or [CRUD-based](https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-crud-based-calls-intro.md) calls.

- **[AsyncResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-asyncresult.md)** - Contains the ID of a deployment or retrieval. In API version 28.0 and earlier, contains status information of any asynchronous metadata call.

- **[CancelDeployResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-canceldeployresult.md)** - Contains information about a deployment cancellation—whether the cancellation completed and the deployment ID.

- **[DeleteResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-deleteresult.md)** - Contains result information for the `deleteMetadata` call.

- **[DeployResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-deployresult.md)** - Contains information about the success or failure of the associated `deploy()` call.

- **[DescribeMetadataResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-describemeta-result.md)** - Contains information about the organization that is useful for developers working with declarative metadata.

- **[DescribeValueTypeResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-describevaluetyperesult.md)** - Contains information about a value type that’s useful for developers working with declarative metadata.

- **[Error](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-error.md)** - Represents an error that occurred during a synchronous CRUD (`createMetadata()`, `updateMetadata()`, or `deleteMetadata()`) operation.

- **[ReadResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-readresult.md)** - Contains result information for the `readMetadata` call.

- **[RetrieveResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-retrieveresult.md)** - The `retrieve()` call returns an array of RetrieveResult objects.

- **[SaveResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-saveresult.md)** - Contains result information for the `createMetadata`, `updateMetadata`, or `renameMetadata` call.

- **[UpsertResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-upsertresult.md)** - Contains information about the result of the associated `upsertMetadata()` call.
