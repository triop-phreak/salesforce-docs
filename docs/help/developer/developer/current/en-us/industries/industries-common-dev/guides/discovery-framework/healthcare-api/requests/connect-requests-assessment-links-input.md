---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 096089bc49aea76ad087b739426da3709c66da5455950333a600b7be3e51d740
title: Assessment Links Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/discovery-framework/healthcare-api/requests/connect-requests-assessment-links-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-assessment-links-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e85e88b53f03a2b48304a1d56084a0f9f8cbc74ab21e608260b045ca597092b
products:
  - Industry Solutions
---

# Assessment Links Input

Associated assessments including id, category, reason and sequence.

## Root XML tag

`<assessmentLinks>`

## JSON Example



```nolang

  {
    "id": "0U3SG00000068Cb0AI",
    "category": "0iPSG0000024n0z2AA",
    "reason": "0iPSG0000024n0z2AA",
    "sequence": 333
  }
]
```

## Properties

| Name       | Type   | Description                                                              | Required | Available Version |
| ---------- | ------ | ------------------------------------------------------------------------ | -------- | ----------------- |
| `category` | String | The category that the supporting content belongs to.                     | No       | 63.0              |
| `id`       | String | The assessment used as the supporting content.                           | Yes      | 55.0              |
| `reason`   | String | The reason why the supporting content is required.                       | No       | 63.0              |
| `sequence` | String | The sequence number of the content when multiple contents are available. | No       | 63.0              |
