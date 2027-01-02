---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3cf2e8b9038676ce6bc07d446507d50deaedfe21e414c7b50900a2a59b3504c9
title: RRA Job Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-relationship-research/business-apis/responses/connect-responses-rra-job-result.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-rra-job-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a02f06ae1cd0cac37cef2eae8b7c5d2c81059b9f6ac90e617e04f47217088ca
products:
  - Industry Solutions
---

# RRA Job Result

Result pointer when job completes.

## JSON Example

Sample response when status is in IN_PROGRESS.



```nolang

  "result": { "insightId": null }
```

## Properties

| Property Name | Type   | Description                                              | Filter Group and Version | Available Version |
| ------------- | ------ | -------------------------------------------------------- | ------------------------ | ----------------- |
| `insightId`   | String | Unique identifier of the generated relationship insight. | Big, 67.0                | 67.0              |
