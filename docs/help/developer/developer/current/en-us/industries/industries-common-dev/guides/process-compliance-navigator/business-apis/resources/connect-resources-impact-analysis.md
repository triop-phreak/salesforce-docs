---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0dfb4e294ccc6b446d8e968e17f8a4ed7e492467dc715439a57f4785007c9a98
title: Impact Analysis Job Status (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/business-apis/resources/connect-resources-impact-analysis.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-impact-analysis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad4a5b88bc7ca4baa3bb968163e5a06aa107c0fe37a02b31c8f4a3d75606a7a3
products:
  - Industry Solutions
---

# Impact Analysis Job Status (GET)

Get the bulk impact analysis job results for a source record.

## Resource



```nolang
/connect/compliance/impact-analysis/{sourceRecordId}
```

The {sourceRecordId} parameter is the ID of the source record.

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/compliance/impact-analysis/1EiSG00000017U50AI?pageSize=10&offset=0
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

67.0

## HTTP Methods

GET

## Path parameter for GET

| Parameter Name   | Type   | Description                                                                                                                      | Required or Optional | Available Version |
| ---------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `sourceRecordId` | String | ID of the source record, such as a regulation version or compliance policy version record, on which the impact analysis was run. | Required             | 67.0              |

## Request Parameters for GET

| Parameter Name | Type    | Description                                         | Required or Optional | Available Version |
| -------------- | ------- | --------------------------------------------------- | -------------------- | ----------------- |
| `offset`       | Integer | Number of records to skip before returning results. | Optional             | 67.0              |
| `pageSize`     | Integer | Number of results per page.                         | Optional             | 67.0              |

## Response Body for GET

[Impact Analysis Job Status](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-impact-analysis-job-status.md)
