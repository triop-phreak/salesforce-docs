---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 96ef9ccd74e471a59d358ccb3a14e77b8767020440814641346b3fbbff16a4f1
title: Decision Model Export Error
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/responses/connect-responses-decision-model-export-error.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-decision-model-export-error.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d06dfb7c978594332bad2c8c472dfaf42160ae4c68c47c5225c9870e60291863
products:
  - Industry Solutions
---

# Decision Model Export Error

Error representation of a failed DMN (Decision Model Notation) export request.

| Property Name  | Type   | Description                                                                 | Filter Group and Version | Available Version |
| -------------- | ------ | --------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `errorCode`    | String | Error code corresponding to the failed export request.                      | Small, 58.0              | 58.0              |
| `errorMessage` | String | Error message corresponding to the failed export request.                   | Small, 58.0              | 58.0              |
| `recordId`     | String | Version ID of the decision matrix for which the data export request failed. | Small, 58.0              | 58.0              |
