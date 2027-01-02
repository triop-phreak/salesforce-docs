---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 05478ad522a11647753770357082c272ae36d80a0476f3d10c50cd0925e261d5
title: Flexible Hierarchy Job Runs Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-job-run-collection.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-job-run-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0379094b3208ed9e3a0c65b40f8f6a5da126953701a566bd7d3e81ebabc21478
products:
  - Financial Services
---

# Flexible Hierarchy Job Runs Response

Output representation of a paginated list of flexible hierarchy rule-based creation job runs that match the request filters.

## JSON Example


```nolang
{
  "hasMoreJobRuns": false,
  "jobRunCount": 1,
  "totalJobRunCount": 1,
  "jobRunRecords": [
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
  ],
  "responseStatus": {
    "statusCode": 200,
    "message": "Job runs retrieved."
  }
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`hasMoreJobRuns`|Boolean|Indicates whether more job runs are available beyond the current page (`true`) or not (`false`).|Big, 68.0|68.0|
|`jobRunCount`|Integer|Number of job runs that are returned in the current page.|Big, 68.0|68.0|
|`jobRunRecords`|[Flexible Hierarchy Job Run Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-job-run-list-item.md)[]|List of job runs, including their details, that are returned in the current page.|Big, 68.0|68.0|
|`responseStatus`|[Flexible Hierarchy Status](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-status.md)|Status code and message for the request.|Big, 68.0|68.0|
|`totalJobRunCount`|Integer|Total number of job runs that match the filter criteria.|Big, 68.0|68.0|

