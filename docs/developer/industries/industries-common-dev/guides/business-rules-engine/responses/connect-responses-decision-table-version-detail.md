---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2366d693b73cc21670dd5202d23917bae8c1f149f242bb83dc010c6a7c700c1
title: Decision Table Version Detail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/responses/connect-responses-decision-table-version-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-decision-table-version-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 166e62b74d7d60c76ce37b0d0a0d54c8dd00a97951bfba4e528d1d34b409f504
products:
  - Industry Solutions
---

# Decision Table Version Detail

Output representation of a decision table version.

## Properties

| Name | Type | Description | Filter Group and Version | Available Version |
| --- | --- | --- | --- | --- |
| `createdBy` | String | Name of the user who created the version. | Small, 67.0 | 67.0 |
| `createdOn` | String | Date and time when the version was created. | Small, 67.0 | 67.0 |
| `decisionTableId` | String | ID of the parent decision table. | Small, 67.0 | 67.0 |
| `description` | String | Description of the version. | Small, 67.0 | 67.0 |
| `endDate` | String | Date and time when the version is no longer effective, in ISO 8601 format. The value is empty when the version has no end date. | Small, 67.0 | 67.0 |
| `id` | String | ID of the version. | Small, 67.0 | 67.0 |
| `lastIncrementalSyncDate` | String | Date and time of the last incremental refresh. | Small, 67.0 | 67.0 |
| `lastSyncDate` | String | Date and time of the last refresh. | Small, 67.0 | 67.0 |
| `name` | String | Name of the version. | Small, 67.0 | 67.0 |
| `rank` | Integer | Priority of the version when more than one active version is effective at the same time. | Small, 67.0 | 67.0 |
| `refreshFailedReason` | String | Reason the version refresh failed. | Small, 67.0 | 67.0 |
| `refreshStatus` | String | Status of the version refresh. Valid values are `Initiated`, `InProgress`, `Completed`, `CompletedWithWarnings`, and `Failed`. | Small, 67.0 | 67.0 |
| `startDate` | String | Date and time when the version becomes effective, in ISO 8601 format. | Small, 67.0 | 67.0 |
| `uploadStatus` | String | Status of the CSV upload for the version. Valid values are `UploadInProgress`, `Completed`, `CompletedWithErrors`, and `Failed`. | Small, 67.0 | 67.0 |
| `versionNumber` | Integer | Number of the version. | Small, 67.0 | 67.0 |
| `versionStatus` | String | Status of the version. Valid values are `Draft`, `Active`, `Inactive`, and `ActivationInProgress`. | Small, 67.0 | 67.0 |
