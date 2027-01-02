---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 705b9483107249b1b649e3ffe424b6a6443e9df41374829bb097b9489607edb4
title: RRA Job Links
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-relationship-research/business-apis/responses/connect-responses-rra-job-links.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-rra-job-links.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 961a2bba0aed4a0b50d148c20c77ed0cd364aae7bb48fb1a2bad6a82b9de0646
products:
  - Industry Solutions
---

# RRA Job Links

Hypermedia links for job status and insight retrieval.

## JSON Example

Sample response when status is in IN_PROGRESS.



```nolang

  "links": {
    "self": "/services/data/vXX.X/connect/rra/relationship-insights/jobs/JOB-LEAD-9f31c",
    "insight": null
  }
```

## Properties

| Property Name | Type   | Description                                                      | Filter Group and Version | Available Version |
| ------------- | ------ | ---------------------------------------------------------------- | ------------------------ | ----------------- |
| `insight`     | String | URL of the generated relationship insight, when available.       | Big, 67.0                | 67.0              |
| `self`        | String | URL of the current relationship insight generation job resource. | Big, 67.0                | 67.0              |
