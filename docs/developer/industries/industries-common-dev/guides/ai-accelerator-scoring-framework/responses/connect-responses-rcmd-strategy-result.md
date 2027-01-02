---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4dee05e38a0e2a74caa31731d9c6cdb56169592a8cca43a999cd8014dd8e28dd
title: Recommendation Strategy Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-accelerator-scoring-framework/responses/connect-responses-rcmd-strategy-result.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-rcmd-strategy-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5d2aea50dcefc2ca47281dc424a7f2e34ae4dd7acf6313967fe76b1c71271c2
products:
  - Industry Solutions
---

# Recommendation Strategy Result

Specifies the strategy result containing the fetched recommendation details for each record.

| Property Name     | Type                                                          | Description                                                                            | Filter Group and Version | Available Version |
| ----------------- | ------------------------------------------------------------- | -------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `errors`          | [Error](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-error.md)                           | Specifies the runtime errors that occur during the recommendation request execution.   | Small, 56.0              | 56.0              |
| `isSuccess`       | Boolean                                                       | Indicates whether the recommendation request was successful (`true`) or not (`false`). | Small, 56.0              | 56.0              |
| `onBehalfOfId`    | String                                                        | The ID of the user or object for which the recommendation request is executed.         | Small, 56.0              | 56.0              |
| `predictionScore` | Double                                                        | The prediction score, which is an input to the recommendation request.                 | Small, 56.0              | 56.0              |
| `recommendations` | [Recommendation Details](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-recommendation.md) | The list of recommendations returned by a recommendation request.                      | Small, 56.0              | 56.0              |
| `recordId`        | String                                                        | The ID of the record for which the recommendation request is executed.                 | Small, 56.0              | 56.0              |
