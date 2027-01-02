---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 97f952274e64fbf625b6300994ec597200e2e5c157e6e8314d00f9fe4602996b
title: Generate Relationship Insights
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-relationship-research/business-apis/responses/connect-responses-generate-relationship-insights.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-generate-relationship-insights.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 99db25c22a25e267fc7d9af12df9b4c09193b525e73fed2b60b336634638c000
products:
  - Industry Solutions
---

# Generate Relationship Insights

Output representation that contains the relationship insight generation details and links to related resources.

## JSON Example

Sample response when status is QUEUED.



```nolang
{
  "jobId": "JOB-LEAD-9f31c",
  "insightId": null,
  "status": "QUEUED",
  "target": {
    "targetRecordId": "006xx0000001234AAA",
    "targetRecordObject": "Opportunity"
  },
  "useCaseApiId": "0hoxx0000000001AAA",
  "useCaseApiName": "RRA_Default",
  "regenerationMode": "REFRESH_IF_EXPIRED",
  "lastUpdated": "2025-01-01T00:00:00.000Z",
  "links": {
    "insight": "/services/data/v67.0/connect/relationship-research/insights/{insightId}",
    "status": "/services/data/v67.0/connect/relationship-research/insights/jobs/{jobId}"
  }
}
```

Sample resonse when status is Already in Progress.



```nolang
{
  "jobId": "JOB-LEAD-9f31c",
  "insightId": "rra-insight-000450",
  "status": "ALREADY_IN_PROGRESS",
  "target": {
    "targetRecordId": "006xx0000001234AAA",
    "targetSObjectType": "Opportunity"
  },
  "useCaseApiId": "0hoxx0000000001AAA",
  "useCaseApiName": "RRA_Default",
  "regenerationMode": "REFRESH_IF_EXPIRED",
  "lastUpdated": "2025-01-01T00:00:00.000Z",
  "links": {
    "insight": "/services/data/v67.0/connect/relationship-research/insights/{insightId}",
    "status": "/services/data/v67.0/connect/relationship-research/insights/jobs/{jobId}"
  }
}
```

## Properties

| Property Name      | Type                                                            | Description                                                                                                                                                       | Filter Group and Version | Available Version |
| ------------------ | --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `insightId`        | String                                                          | Identifier of the relationship insight record associated with the request, if available at the time of the response. This value is null if the request is queued. | Big, 67.0                | 67.0              |
| `jobId`            | String                                                          | Identifier for the asynchronous request to track status and support logging and observability.                                                                    | Big, 67.0                | 67.0              |
| `lastUpdated`      | String                                                          | Timestamp of the most recent status or insight update for the request.                                                                                            | Big, 67.0                | 67.0              |
| `links`            | [Rra Links](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-rra-links.md)[]                   | Optional hypermedia links to related resources, such as insight retrieval or request status APIs.                                                                 | Big, 67.0                | 67.0              |
| `regenerationMode` | String                                                          | Regeneration mode applied to the request.                                                                                                                         | Big, 67.0                | 67.0              |
| `status`           | String                                                          | Current status of the request. Possible values include QUEUED, IN_PROGRESS, COMPLETED, FAILED, and ALREADY_IN_PROGRESS.                                           | Big, 67.0                | 67.0              |
| `target`           | [Rra Insight Target](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-rra-insight-target.md)[] | Target record metadata for the insight.                                                                                                                           | Big, 67.0                | 67.0              |
| `useCaseApiId`     | String                                                          | ID of the relationship research insight use case applied during insight generation.                                                                               | Big, 67.0                | 67.0              |
| `useCaseApiName`   | String                                                          | Name of the relationship research insight use case applied during insight generation.                                                                             | Big, 67.0                | 67.0              |
