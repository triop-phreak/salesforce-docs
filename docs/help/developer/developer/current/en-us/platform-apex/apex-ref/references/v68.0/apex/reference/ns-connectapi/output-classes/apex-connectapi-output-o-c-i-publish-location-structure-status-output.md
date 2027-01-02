---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62d9ebe0fc5c1485ad7abd2b3462456fc9b8077016e5cfc62ff69e6c4a176490
title: ConnectApi.OCIPublishLocationStructureStatusOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-o-c-i-publish-location-structure-status-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-publish-location-structure-status-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18791a598f47c423a59365882eb013d652c09044f3aa79bfd4e4aad0c8d050ad
products:
  - Salesforce Platform
---

# ConnectApi.OCIPublishLocationStructureStatusOutputRepresentation

Detailed status of a publish location structure job.

Subclass of [ConnectApi.OCIBaseOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-base-output.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`endTimeUTC`|String|The UTC time when the job finished. (for example: "2020-07-06T22:54:08.012Z")|51.0|
|`recordsProcessedCount`|Integer|The number of records processed by the job.|51.0|
|`recordsReadCount`|Integer|The number of records read by the job.|51.0|
|`recordsSkippedCount`|Integer|The number of records skipped by the job.|51.0|
|`startTimeUTC`|String|The UTC time when the job started. (for example: "2020-07-06T22:53:06.788Z")|51.0|
|`status`|String|The status of the job. (e.g., "PENDING," "COMPLETED," etc.).|51.0|
|`uploadId`|String|Identifier of the job.|51.0|
|`validationErrors`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<`String`>|List of any validation errors returned by the job.|51.0|
|`validationStatus`|String|The validation status of the job.|51.0|

