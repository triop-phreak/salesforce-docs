---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 23bbc717b74ac13d1dfa81535a4794f41c683c66f46235ee400ed25cf53e3902
title: Flexible Hierarchy Job Run Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-job-run.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-job-run.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 04e7e49985bac48d5995004bb4ac8225ce5bfd2f628ff61dd8d3f16bbce14f94
products:
  - Financial Services
---

# Flexible Hierarchy Job Run Response

Details of a single flexible hierarchy rule-based creation job run, including status, record counts, and the user who started the run.

## JSON Example


```nolang
{
  "id": "1qGRG00000001AMA2",
  "name": "FHJR-00000042",
  "status": "Completed",
  "type": "Creation",
  "totalJobRunCount": 100,
  "processedRecordCount": 100,
  "unprocessedRecordCount": 0,
  "createdDate": "2026-07-09T12:34:56.000Z",
  "endDateTime": "2026-07-09T12:40:12.000Z",
  "ownerId": "005xx0000012345AAA",
  "ownerName": "Jane Smith",
  "flexHierVldJobRunId": null,
  "flexHierVldJobRunName": null,
  "responseStatus": {
    "statusCode": 200,
    "message": "Job run retrieved."
  }
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`createdDate`|String|Date and time when the job run was created.|Big, 68.0|68.0|
|`endDateTime`|String|Date and time when the job run is completed. Shows `null` when `status` is `InProgress`.|Big, 68.0|68.0|
|`flexHierVldJobRunId`|String|18-character ID of the related flexible hierarchy validation job run. Shows `null` when no validation job run is associated.|Big, 68.0|68.0|
|`flexHierVldJobRunName`|String|Name of the related flexible hierarchy validation job run. Shows `null` when no validation job run is associated.|Big, 68.0|68.0|
|`id`|String|ID of the flexible hierarchy job run.|Big, 68.0|68.0|
|`name`|String|System-generated name of the job run. The name uses the auto-number pattern `FHJR-{00000000}`.|Big, 68.0|68.0|
|`ownerId`|String|ID of the user who started the job run.|Big, 68.0|68.0|
|`ownerName`|String|Name of the user who started the job run.|Big, 68.0|68.0|
|`processedRecordCount`|Integer|Number of records that are successfully processed.|Big, 68.0|68.0|
|`responseStatus`|[Flexible Hierarchy Status](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-status.md)|Status code and message for the API request.|Big, 68.0|68.0|
|`status`|String|Current status of the job run. Valid values are: `InProgress`, `Failed`, and `Completed`.|Big, 68.0|68.0|
|`totalJobRunCount`|Integer|Total number of records that are included in the job run.|Big, 68.0|68.0|
|`type`|String|Type of hierarchy operation performed by the job run. Valid values are: `Creation`, `Update`, and `Deletion`.|Big, 68.0|68.0|
|`unprocessedRecordCount`|Integer|Number of records that aren't processed yet.|Big, 68.0|68.0|

