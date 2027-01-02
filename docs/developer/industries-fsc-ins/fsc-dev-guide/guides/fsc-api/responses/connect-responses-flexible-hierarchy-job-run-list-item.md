---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38ead015c3e607307de6683ea36aea3337cd26eb22432d3854cda4cd40ef22ae
title: Flexible Hierarchy Job Run Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-job-run-list-item.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-job-run-list-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 64db206d77c8e951bd333c541981e0c6a7cbb4ad3d162cd74646c18b9e88df29
products:
  - Financial Services
---

# Flexible Hierarchy Job Run Details

Details of a flexible hierarchy rule-based creation job run as an item in a paginated list, including status, record counts, and the user who started the run.

## JSON Example


```nolang
{
  "id": "1qGRG00000001AMA2",
  "name": "FHJR-00000042",
  "status": "Completed",
  "jobRunType": "Creation",
  "processedRecordCount": 100,
  "unprocessedRecordCount": 0,
  "totalRecordCount": 100,
  "createdDate": "2026-07-09T12:34:56.000Z",
  "endDateTime": "2026-07-09T12:40:12.000Z",
  "ownerId": "005xx0000012345AAA",
  "ownerName": "Jane Smith",
  "flexHierValidationJobRunId": null,
  "flexHierValidationJobRunName": null
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`createdDate`|String|Date and time when the job run was created.|Big, 68.0|68.0|
|`endDateTime`|String|Date and time when the job run is completed. Shows `null` when `status` is `InProgress`.|Big, 68.0|68.0|
|`flexHierValidationJobRunId`|String|18-character ID of the related flexible hierarchy validation job run. Shows `null` when no validation job run is associated.|Big, 68.0|68.0|
|`flexHierValidationJobRunName`|String|Name of the related flexible hierarchy validation job run. Shows `null` when no validation job run is associated.|Big, 68.0|68.0|
|`id`|String|ID of the flexible hierarchy job run.|Big, 68.0|68.0|
|`jobRunType`|String|Type of the hierarchy operation that's performed by the job run. Valid values are: `Creation`, `Update`, and `Deletion`.|Big, 68.0|68.0|
|`name`|String|System-generated name of the job run. The name uses the auto-number pattern `FHJR-{00000000}`.|Big, 68.0|68.0|
|`ownerId`|String|ID of the user who started the job run.|Big, 68.0|68.0|
|`ownerName`|String|Name of the user who started the job run.|Big, 68.0|68.0|
|`processedRecordCount`|Integer|Number of records that are successfully processed so far.|Big, 68.0|68.0|
|`status`|String|Current status of the job run. Valid values are: `InProgress`, `Failed`, and `Completed`.|Big, 68.0|68.0|
|`totalRecordCount`|Integer|Total number of records that are included in the job run.|Big, 68.0|68.0|
|`unprocessedRecordCount`|Integer|Number of records that aren't processed yet.|Big, 68.0|68.0|

