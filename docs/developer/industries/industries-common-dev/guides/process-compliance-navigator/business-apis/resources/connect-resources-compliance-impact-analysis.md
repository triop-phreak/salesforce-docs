---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f8ea911fba8b8ba31044dcf4c3971564cdbf5751a028616135a318534a31eb6
title: Impact Analysis (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/business-apis/resources/connect-resources-compliance-impact-analysis.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-compliance-impact-analysis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad428751328daf9e23f4e926a60a813b178388f885c88e5f4685fca7c5db379a
products:
  - Industry Solutions
---

# Impact Analysis (POST)

Start an asynchronous bulk impact analysis job for a regulation or policy version and the associated clause versions.

## Resource



```nolang
/connect/compliance/impact-analysis
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/compliance/impact-analysis
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

67.0

## HTTP Methods

POST

## Request Body for POST

### JSON Example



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

### Properties

| Name                          | Type     | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Required or Optional | Available Version |
| ----------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------- | ----------------- |
| `selected​Clause​Version​Ids` | String[] | IDs of the clause versions to analyze for impact. The clause versions must be active and associated with the specified source record, such as a regulation version or policy version record. The analysis runs only on the specified clause versions, even if the source record has additional active clause versions. The clause version IDs are processed in batches of five. For example, if 10 clause version IDs are specified, the API processes the impact analysis in two batches. | Required             | 67.0              |
| `selected​Target​Objects`     | String[] | Types of records to find impacted results for. Valid values depend on the type of source record that's specified in `sourceRecordId`:<ul><li>If the source record is a regulation version, valid values for this parameter are `ComplianceControlVersion`, `BusinessOperationsProcess`, and `CompliancePlcyClauseVersion`.</li><li>If the source record is a policy version, valid values for this parameter are `ComplianceControlVersion` and `BusinessOperationsProcess`.</li></ul>     | Required             | 67.0              |
| `sourceRecordId`              | String   | ID of the regulation version or policy version record on which you want to perform impact analysis. The clause versions specified in `selectedClauseVersionIds` must be associated with this record.                                                                                                                                                                                                                                                                                       | Required             | 67.0              |

## Response Body for POST

[Bulk Impact Analysis Async Response](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-bulk-impact-analysis-async-response.md)
