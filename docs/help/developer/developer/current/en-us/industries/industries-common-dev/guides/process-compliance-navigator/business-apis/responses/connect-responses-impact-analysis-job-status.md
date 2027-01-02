---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c5fa705107379a11b5fec05f65a6db02955c23e9d48e918b2fa55cfd7b04372c
title: Impact Analysis Job Status
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/business-apis/responses/connect-responses-impact-analysis-job-status.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-impact-analysis-job-status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9830b03f746fc9fff31bbf3d004127f00bdb2c5d76241bfd83bd079d6b24eea3
products:
  - Industry Solutions
---

# Impact Analysis Job Status

Output representation of the details of the bulk impact analysis job.

## JSON Example



```nolang
{
  "status": "Completed",
  "totalBatches": 3,
  "processedBatches": 3,
  "lastRunTimeStamp": "2026-01-05T15:45:32.000Z",
  "totalClausesAnalyzed": 12,
  "successfulClausesCount": 10,
  "failedClausesCount": 2,
  "errors": [],
  "sourceRecordId": "1EiSG00000017U50AI",
  "selectedClauseVersionIds": [
    "1Ehxx0000004CAKCA2",
    "1Ehxx0000004CALCA2",
    "1Ehxx0000004CAMCA2"
  ],
  "selectedTargetObjects": [
    "CompliancePlcyClauseVersion",
    "ComplianceControlVersion",
    "BusinessOperationsProcess"
  ],
  "results": {
    "CompliancePlcyClauseVersion": {
      "totalResponseCount": 150,
      "impactedRecords": [
        {
          "impactedRecordId": "1Joxx0000004CFUCA2",
          "impactedBy": ["1Ehxx0000004CAKCA2", "1Ehxx0000004CALCA2"]
        }
      ]
    },
    "ComplianceControlVersion": {
      "totalResponseCount": 1,
      "impactedRecords": [
        {
          "impactedRecordId": "18txx0000004CDsAAM",
          "impactedBy": ["1Ehxx0000004CAMCA2"]
        }
      ]
    },
    "BusinessOperationsProcess": {
      "totalResponseCount": 100,
      "impactedRecords": [
        {
          "impactedRecordId": "1Ekxx0000004CCGCA2",
          "impactedBy": ["1Ehxx0000004CALCA2"]
        }
      ]
    }
  }
}
```

## Properties

| Property Name                 | Type                                                                                | Description                                                                                                                                                                                                                                                                                                                                                                        | Filter Group and Version | Available Version |
| ----------------------------- | ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `errors`                      | String[]                                                                            | Error messages that are encountered during impact analysis.                                                                                                                                                                                                                                                                                                                        | Big, 67.0                | 67.0              |
| `failed​Clauses​Count`        | Integer                                                                             | Number of clause versions that failed during analysis.                                                                                                                                                                                                                                                                                                                             | Big, 67.0                | 67.0              |
| `last​Run​Time​Stamp`         | String                                                                              | Date and time indicating when the impact analysis was last run.                                                                                                                                                                                                                                                                                                                    | Big, 67.0                | 67.0              |
| `processed​Batches`           | Integer                                                                             | Number of batches processed so far. Each batch contains up to five clause versions. This value increases as each batch completes and reaches `totalBatches` when the job is complete.                                                                                                                                                                                              | Big, 67.0                | 67.0              |
| `results`                     | Map\<String, [Impact Analysis Result](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-impact-analysis-result.md)> | Impact analysis results grouped by target objects. Valid keys are `CompliancePlcyClauseVersion`, `ComplianceControlVersion`, and `Business​Operations​Process`. Empty while the job status is `InProgress`. Populated when the status is `Completed`.                                                                                                                              | Big, 67.0                | 67.0              |
| `selected​Clause​Version​Ids` | String[]                                                                            | IDs of the clause versions that are selected for analysis.                                                                                                                                                                                                                                                                                                                         | Big, 67.0                | 67.0              |
| `selected​Target​Objects`     | String[]                                                                            | Target objects that are included in the impact analysis.                                                                                                                                                                                                                                                                                                                           | Big, 67.0                | 67.0              |
| `source​RecordId`             | String                                                                              | ID of the source record, such as a regulation version or policy version record.                                                                                                                                                                                                                                                                                                    | Big, 67.0                | 67.0              |
| `status`                      | String                                                                              | Status of the bulk impact analysis job. Valid values are:<ul><li>`NotStarted`—Indicates that the job is not started.</li><li>`InProgress`—Indicates that the job is still being processed.</li><li>`Completed`—Indicates that the job has finished and the `results` field is populated.</li><li>`Failed`—Indicates that the job encountered an error during processing.</li></ul> | Big, 67.0                | 67.0              |
| `successful​Clauses​Count`    | Integer                                                                             | Number of clause versions that are successfully analyzed.                                                                                                                                                                                                                                                                                                                          | Big, 67.0                | 67.0              |
| `total​Batches`               | Integer                                                                             | Total number of batches created for processing. The value is calculated by grouping clause version IDs into sets of five.                                                                                                                                                                                                                                                          | Big, 67.0                | 67.0              |
| `total​Clauses​Analyzed`      | Integer                                                                             | Total number of clause version IDs that are specified for impact analysis.                                                                                                                                                                                                                                                                                                         | Big, 67.0                | 67.0              |
