---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f54cbfab4cd51474d16dfb16820e187d19057ec835bfe9b8168669af91ce77ba
title: RRA Job Error
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-relationship-research/business-apis/responses/connect-responses-rra-job-error.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-rra-job-error.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8bc9094aef4e8111ac2cbb574c03a91cdcca568638f4be57b592c37082ebdc1
products:
  - Industry Solutions
---

# RRA Job Error

Output representation of error details gated by includeDiagnostics and caller permissions.

## JSON Example



```nolang
{
  "errorCode": "RRA_JOB_FAILED",
  "message": "The job failed to complete.",
  "diagnosticDetails": {
    "failureStage": "model_inference",
    "traceToken": "00Dxx0000001ABC-005xx000001WAYNE-9f31c"
  }

```

## Properties

| Property Name       | Type                 | Description                                                                                                        | Filter Group and Version | Available Version |
| ------------------- | -------------------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `diagnosticDetails` | Map\<String, Object> | Diagnostic information related to the error. Returned only for authorized users when diagnostic output is enabled. | Big, 67.0                | 67.0              |
| `errorCode`         | String               | Error code associated with the failed job.                                                                         | Big, 67.0                | 67.0              |
| `message`           | String               | Description of the error.                                                                                          | Big, 67.0                | 67.0              |
