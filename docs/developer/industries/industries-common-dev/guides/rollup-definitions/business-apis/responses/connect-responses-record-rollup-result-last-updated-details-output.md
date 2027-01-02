---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28b1b822ac8077af56c943d4493ca20b6f269bd4f07aa097c422d46341084a42
title: Record Rollup Result Last Updated Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/rollup-definitions/business-apis/responses/connect-responses-record-rollup-result-last-updated-details-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-record-rollup-result-last-updated-details-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 35aa0119943f6149b34017e781e7597b9e1c20345817eb8bc004dca4058a64cb
products:
  - Industry Solutions
---

# Record Rollup Result Last Updated Details

Represents the last updated information of the record rollup results.

## JSON Example



```nolang

  "lastUpdatedDetails": {
	"errorType": "NOT_FOUND",
	"epochTime": 1733734423000,
	"processingMode": "Batch"
  }
```

## Properties

| Property Name    | Type   | Description                                                                                                                             | Filter Group and Version | Available Version |
| ---------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `epochTime`      | Long   | The epoch timestamp in milliseconds when the record rollup results were last updated for the specified definition and anchor record ID. | Small, 64.0              | 64.0              |
| `errorType`      | String | Type of error encountered while fetching the last updated record rollup definition details.                                             | Small, 64.0              | 64.0              |
| `processingMode` | String | The record rollup mode used to generate the last updated details. Valid Values are:<ul><li>`Batch`</li><li>`On-Demand`</li></ul>        | Small, 64.0              | 64.0              |
