---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3340353203d3ec9a0f6c88602f6ec126f56c18b9a51cd60c0962eb6095eebd9a
title: Get Relationship Insights Job Status
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-relationship-research/business-apis/responses/connect-responses-get-relationship-insights-job-status.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-get-relationship-insights-job-status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a990cb6f871911fce4aa2a990ffd74ca033d5e1a6e94c1accf21441d6f1edf0
products:
  - Industry Solutions
---

# Get Relationship Insights Job Status

Output representation that contains information about the relationship insight generation job and links to related resources.

## JSON Example

Sample response when status is in IN_PROGRESS.



```nolang
{
  "jobId": "JOB-LEAD-9f31c",
  "status": "IN_PROGRESS",
  "createdDate": "2026-01-16T01:15:00.000Z",
  "lastUpdated": "2026-01-16T01:18:30.000Z",
  "target": { "targetRecordObject": "Opportunity", "targetRecordId": "006xx0000001234AAA" },
  "useCaseApiName": "RRA_Default",
  "regenerationMode": "REFRESH_IF_EXPIRED",
  "progress": { "stage": "collecting_sources", "percentComplete": 35 },
  "result": { "insightId": null },
  "error": null,
  "links": {
    "self": "/services/data/vXX.X/connect/rra/relationship-insights/jobs/JOB-LEAD-9f31c",
    "insight": null
  }
}

```

Sample resonse when status is COMPLETED.



```nolang
{
  "jobId": "JOB-LEAD-9f31c",
  "status": "COMPLETED",
  "createdDate": "2026-01-16T01:15:00.000Z",
  "lastUpdated": "2026-01-16T01:22:10.000Z",
  "target": { "targetRecordObject": "Opportunity", "targetRecordId": "006xx0000001234AAA" },
  "useCaseApiName": "RRA_Default",
  "regenerationMode": "REFRESH_IF_EXPIRED",
  "progress": { "stage": "persisted", "percentComplete": 100 },
  "result": { "insightId": "rra-insight-000456" },
  "error": null,
  "links": {
    "self": "/services/data/vXX.X/connect/rra/relationship-insights/jobs/JOB-LEAD-9f31c",
    "insight": "/services/data/vXX.X/connect/rra/relationship-insights/rra-insight-000456"
  }
}

```

## Properties

| Property Name       | Type                                                            | Description                                                                                                                                                                                               | Filter Group and Version | Available Version |
| ------------------- | --------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `createdDate`       | String                                                          | Date and time when the job was created.                                                                                                                                                                   | Big, 67.0                | 67.0              |
| `diagnosticDetails` | String                                                          | Additional diagnostic information for administrators and support tooling. Includes information such as error details, processing stage, and trace token. Returned only when `includeDiagnostics` is true. | Big, 67.0                | 67.0              |
| `error`             | [RRA Job Error](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-rra-job-error.md)[]           | Error information for the job, when available.                                                                                                                                                            | Big, 67.0                | 67.0              |
| `insightId`         | String                                                          | Identifier of the relationship insight record associated with the request, if available at the time of the response. This value can be null if the request is queued.                                     | Big, 67.0                | 67.0              |
| `jobId`             | String                                                          | Identifier for the asynchronous request to track status and support logging and observability.                                                                                                            | Big, 67.0                | 67.0              |
| `lastUpdated`       | String                                                          | Timestamp of the most recent status or insight update for this request.                                                                                                                                   | Big, 67.0                | 67.0              |
| `links`             | [RRA Job Links](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-rra-job-links.md)[]           | Optional hypermedia links to related resources, such as insight retrieval or request status APIs.                                                                                                         | Big, 67.0                | 67.0              |
| `progress`          | [RRA Job Progress](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-rra-job-progress.md)[]     | Progress information for the relationship insight generation job.                                                                                                                                         | Big, 67.0                | 67.0              |
| `regenerationMode`  | String                                                          | Regeneration mode applied to the request.                                                                                                                                                                 | Big, 67.0                | 67.0              |
| `result`            | [RRA Job Result](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-rra-job-result.md)[]         | Information about the generated relationship insight after job completes.                                                                                                                                 | Big, 67.0                | 67.0              |
| `status`            | String                                                          | Current status of the relationship insight generation job. Possible values include QUEUED, IN_PROGRESS, COMPLETED, FAILED, and ALREADY_IN_PROGRESS.                                                       | Big, 67.0                | 67.0              |
| `target`            | [RRA Insight Target](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-rra-insight-target.md)[] | Target record metadata for the insight.                                                                                                                                                                   | Big, 67.0                | 67.0              |
| `useCaseApiId`      | String                                                          | ID of the relationship research insight use case applied during insight generation.                                                                                                                       | Big, 67.0                | 67.0              |
| `useCaseApiName`    | String                                                          | Name of the relationship research insight use case applied during insight generation.                                                                                                                     | Big, 67.0                | 67.0              |
