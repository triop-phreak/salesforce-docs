---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 717ef353aac4da56e505f9318feecd920d0997fdef221dc81fcef8f4147830a6
title: Compliance Job Status
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/business-apis/responses/connect-responses-compliance-job-status.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-compliance-job-status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7cbc6cd2a1f4a0e31448801149dae619f9015ff7b015b3e8867c2fe38565cb89
products:
  - Industry Solutions
---

# Compliance Job Status

Output representation for the details of the compliance job.

## JSON Example



```nolang
{
  "jobId": "YYx123456789012345",
  "totalEvaluationsCount": 2,
  "successfulEvaluationsCount": 2,
  "failedEvaluationsCount": 0,
  "complianceProcedureId": "18GXX0001234501",
  "complianceProcedureVersionId": "18HXX0001234501",
  "results": [
    {
      "status": "SUCCESS",
      "transactionId": "ZZ9123456789012345",
      "transactionKey": "uuid-1234-5678-9012-eu",
      "isCompliant": true,
      "controls": [
        {
          "complianceControlId": "18QXX0001234501",
          "complianceControlVersionId": "18tXX0001234501",
          "status": "SUCCESS",
          "isCompliant": true,
          "complianceMessage": "Control A passed"
        }
      ]
    }
  ]
}
```

## Properties

| Property Name                    | Type                                                                                             | Description                                                                     | Filter Group and Version | Available Version |
| -------------------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `compliance​ProcedureId`         | String                                                                                           | ID of the compliance procedure.                                                 | Big, 65.0                | 65.0              |
| `compliance​Procedure​VersionId` | String                                                                                           | ID of the compliance procedure version.                                         | Big, 65.0                | 65.0              |
| `failed​EvaluationCount`         | Integer                                                                                          | Number of evaluations that failed.                                              | Big, 65.0                | 65.0              |
| `jobId`                          | String                                                                                           | Job ID that's associated with the async evaluation of the compliance procedure. | Big, 65.0                | 65.0              |
| `results`                        | [Compliance Procedure Evaluation](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-compliance-procedure-evaluation-output.md)[] | List of evaluation results for the compliance procedure.                        | Big, 65.0                | 65.0              |
| `successful​EvaluationCount`     | Integer                                                                                          | Number of evaluations that are successful.                                      | Big, 65.0                | 65.0              |
| `total​EvaluationCount`          | Integer                                                                                          | Total number of evaluations.                                                    | Big, 65.0                | 65.0              |
