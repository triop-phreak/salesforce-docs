---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff9b9ef10ad831f8c48c2d1198fdf7d327b3feb3c061357c4bfd9683f4274afb
title: Compliance Job Results (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/business-apis/resources/connect-resources-compliance-job-status.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-compliance-job-status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93b26c6d8fccf91af2ea0d846c0636dac64bda44d0baffed7bdb3d8d33b31be6
products:
  - Industry Solutions
---

# Compliance Job Results (GET)

Get the compliance job results.

## Resource



```nolang
/connect/compliance/jobs/{jobId}
```

The {jobId} parameter is the ID of the job.

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/68.0/connect/compliance/jobs/YYx123456789012345
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

65.0

## HTTP Methods

GET

## Path parameter for GET

| Parameter Name | Type   | Description                                                 | Required or Optional | Available Version |
| -------------- | ------ | ----------------------------------------------------------- | -------------------- | ----------------- |
| `jobId`        | String | ID of the compliance evaluation job to get the details for. | Required             | 65.0              |

## Request Parameters for GET

| Parameter Name | Type    | Description                                         | Required or Optional | Available Version |
| -------------- | ------- | --------------------------------------------------- | -------------------- | ----------------- |
| `offset`       | Integer | Number of records skipped before returning results. | Optional             | 65.0              |
| `pageSize`     | Integer | Number of results per page.                         | Optional             | 65.0              |

## Response Body for GET

[Compliance Job Status](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-compliance-job-status.md)
