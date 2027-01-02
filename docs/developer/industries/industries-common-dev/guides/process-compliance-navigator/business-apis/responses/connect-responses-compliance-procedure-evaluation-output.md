---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a5630c1407dada06cc8b8176dd5bc269acc24bb6ed4c86d54132e1b78cea8e4
title: Compliance Procedure Evaluation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/business-apis/responses/connect-responses-compliance-procedure-evaluation-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-compliance-procedure-evaluation-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3894553274d62154fb3ee472f0d761a969474ccb59a73ae27d460f9b08395608
products:
  - Industry Solutions
---

# Compliance Procedure Evaluation

Represents a single compliance procedure evaluation result.

## JSON Example



```nolang
[
  {
    "status": "SUCCESS",
    "transactionId": "ZZ9123456789012345",
    "transactionKey": "uuid-1234-5678-9012-eu",
    "isCompliant": true,
    "errorId": [],
    "errorMessage": [],
    "controls": [
      {
        "complianceControlId": "18QXX0001234501",
        "complianceControlVersionId": "18tXX0001234501",
        "status": "SUCCESS",
        "isCompliant": true,
        "complianceMessage": "Control A passed",
        "errorId": [],
        "errorMessage": []
      }
    ]
  }
]
```

## Properties

| Property Name    | Type                                                                                         | Description                                                                                            | Filter Group and Version | Available Version |
| ---------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `controls`       | [Compliance Control Evaluation](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-compliance-control-evaluation-output.md)[] | Details of the compliance control evaluation results.                                                  | Big, 64.0                | 64.0              |
| `errorId`        | String                                                                                       | ID for the error that occurs when compliance evaluation fails.                                         | Big, 64.0                | 64.0              |
| `errorMessage`   | String                                                                                       | Messages for the error that occurs when compliance evaluation fails.                                   | Big, 64.0                | 64.0              |
| `isCompliant`    | Boolean                                                                                      | Indicates whether the compliance check has passed (`true`) or not (`false`).                           | Big, 64.0                | 64.0              |
| `status`         | String                                                                                       | Specifies the status of the compliance check. Valid values are:<ul><li>Error</li><li>Success</li></ul> | Big, 64.0                | 64.0              |
| `transactionId`  | String                                                                                       | Transaction ID that's generated during the API call.                                                   | Big, 64.0                | 64.0              |
| `transactionKey` | String                                                                                       | Transaction key for the evaluation request.                                                            | Big, 64.0                | 64.0              |
