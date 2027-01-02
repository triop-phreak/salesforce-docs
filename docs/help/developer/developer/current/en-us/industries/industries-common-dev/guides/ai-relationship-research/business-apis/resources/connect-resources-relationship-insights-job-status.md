---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e75da9371189c83fbace9782369c5cf7315b2369deaaa39794c1642fc5cb443
title: Relationship Insights Job Status (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-relationship-research/business-apis/resources/connect-resources-relationship-insights-job-status.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-relationship-insights-job-status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 643b77d5ed178c6995cddf7b0d86ec7d5d414358dde91aebb2443a5e87f94c10
products:
  - Industry Solutions
---

# Relationship Insights Job Status (GET)

Retrieve the status of a relationship insight generation job. Use this resource to monitor the progress of asynchronous relationship insight generation and retrieve information about the generated relationship insight when available.

## Resource



```nolang
/connect/relationship-research/insights/jobs/{jobId}
```

The {jobId} parameter is the ID of the job.

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/relationship-research/insights/jobs/JOB-LEAD-9f31c
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

67.0

## HTTP Methods

GET

## Request Parameters for GET

| Parameter Name       | Type    | Description                                                                                                                                                                          | Required or Optional | Available Version |
| -------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------- | ----------------- |
| `includeDiagnostics` | Boolean | Indicates whether the response includes additional diagnostic information, such as error details, processing stage, and trace token, for authorized users (`true`) or not (`false`). | Optional             | 67.0              |
| `includeLinks`       | Boolean | Indicates whether the response includes links to related resources, such as the generated relationship insight, when available (`true`) or not (`false`).                            | Optional             | 67.0              |

## Response Body for GET

[Get Relationship Insights Job Status](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-get-relationship-insights-job-status.md)
