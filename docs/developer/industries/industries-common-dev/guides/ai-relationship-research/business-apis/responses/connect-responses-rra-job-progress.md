---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 558c276eecb3c57b04d9d52d5ab70bbd0fe62f8f7a39947fdd01df85ee1fee1c
title: RRA Job Progress
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-relationship-research/business-apis/responses/connect-responses-rra-job-progress.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-rra-job-progress.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 359e32d4802eae3783884ce8ac9844baf61ed80537aac1c40dd015c2bda1e0c5
products:
  - Industry Solutions
---

# RRA Job Progress

Output representation that contains progress information for the relationship insight generation job.

## JSON Example

Sample response when status is in IN_PROGRESS.



```nolang

  "progress": { "stage": "collecting_sources", "percentComplete": 35 }
```

## Properties

| Property Name     | Type    | Description                                                               | Filter Group and Version | Available Version |
| ----------------- | ------- | ------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `percentComplete` | Integer | Percentage of the relationship insight generation job that has completed. | Big, 67.0                | 67.0              |
| `stage`           | String  | Current processing stage of the relationship insight generation job.      | Big, 67.0                | 67.0              |
