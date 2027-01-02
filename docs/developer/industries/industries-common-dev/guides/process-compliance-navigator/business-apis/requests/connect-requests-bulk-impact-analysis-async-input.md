---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff8dec0d5c0376259f46b8390726d6b26a92230a0f46566633b8561c84f3da8c
title: Bulk Impact Analysis Async Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/business-apis/requests/connect-requests-bulk-impact-analysis-async-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-bulk-impact-analysis-async-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4fdb246efea0c9565d762b9f6751617834ae5c42c91432ce54ce1cebe7ddb387
products:
  - Industry Solutions
---

# Bulk Impact Analysis Async Input

Input representation for a bulk impact analysis async request.

## JSON Example



```nolang
{
  "sourceRecordId": "1Eiv00000000PP2AAO",
  "selectedClauseVersionIds": [
    "1G500000000AA2AAO",
    "1G500000000AA3AAO"
  ],
  "selectedTargetObjects": [
    "CompliancePlcyClauseVersion",
    "ComplianceControlVersion",
    "BusinessOperationsProcess"
  ]
}
```

## Properties

| Name                          | Type     | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Required or Optional | Available Version |
| ----------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------- | ----------------- |
| `selected​Clause​Version​Ids` | String[] | IDs of the clause versions to analyze for impact. The clause versions must be active and associated with the specified source record, such as a regulation version or policy version record. The analysis runs only on the specified clause versions, even if the source record has additional active clause versions. The clause version IDs are processed in batches of five. For example, if 10 clause version IDs are specified, the API processes the impact analysis in two batches. | Required             | 67.0              |
| `selected​Target​Objects`     | String[] | Types of records to find impacted results for. Valid values depend on the type of source record that's specified in `sourceRecordId`:<ul><li>If the source record is a regulation version, valid values for this parameter are `ComplianceControlVersion`, `BusinessOperationsProcess`, and `CompliancePlcyClauseVersion`.</li><li>If the source record is a policy version, valid values for this parameter are `ComplianceControlVersion` and `BusinessOperationsProcess`.</li></ul>     | Required             | 67.0              |
| `sourceRecordId`              | String   | ID of the regulation version or policy version record on which you want to perform impact analysis. The clause versions specified in `selectedClauseVersionIds` must be associated with this record.                                                                                                                                                                                                                                                                                       | Required             | 67.0              |
