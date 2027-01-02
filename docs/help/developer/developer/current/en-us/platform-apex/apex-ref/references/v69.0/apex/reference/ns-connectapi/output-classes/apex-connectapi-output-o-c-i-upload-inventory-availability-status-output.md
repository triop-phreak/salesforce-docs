---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a166f44a0f80177e8921e67ca82ed2f1c41bfd88cb7a38e0462e0d3a21ae609d
title: ConnectApi.OCIUploadInventoryAvailabilityStatusOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-o-c-i-upload-inventory-availability-status-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-upload-inventory-availability-status-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb6a50a54caa3479cce9227dac963715c7cfe6d843021bd107841aa7ce99a473
products:
  - Salesforce Platform
---

# ConnectApi.OCIUploadInventoryAvailabilityStatusOutputRepresentation

Detailed status of an upload inventory availability job.

Subclass of [ConnectApi.OCIBaseOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-base-output.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`endTimeUTC`|String|The UTC time when the job finished. (for example: "2020-07-06T22:54:08.012Z")|51.0|
|`recordsProcessedCount`|Integer|The number of records processed by the job.|51.0|
|`recordsReadCount`|Integer|The number of records read by the job.|51.0|
|`recordsSkippedCount`|Integer|The number of records skipped by the job.|51.0|
|`startTimeUTC`|String|The UTC time when the job started. (for example: "2020-07-06T22:53:06.788Z")|51.0|
|`status`|String|The overall status of the inventory availability upload (e.g. "PENDING", "COMPLETED").|51.0|
|`uploadId`|String|Identifier of the job.|51.0|
|`validationErrors`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<`String`>|List of any validation errors returned by the job.|51.0|
|`validationStatus`|String|The validation status of the job.|51.0|

