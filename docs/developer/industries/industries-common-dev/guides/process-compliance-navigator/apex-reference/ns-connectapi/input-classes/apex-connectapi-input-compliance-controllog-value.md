---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db4a1dc38ef0429c4b13d7c4885fc06f378498c40156a47f316c7aec770a68f8
title: ConnectApi.ComplianceControllogValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-compliance-controllog-value.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-input-compliance-controllog-value.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8565ac503708f00a1a844fd2eb2838a3eb38e0e0b53853d9b11c220cc3eeb849
products:
  - Industry Solutions
---

# ConnectApi.ComplianceControllogValue

Compliance controllog value.

| Property                           | Type                                                                                                                                                  | Description                                                                                                                                                                                                                    | Available Version |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------- |
| `businessContextAndEvidence`       | Map\<String, [ConnectApi.ComplianceLoggingBusinessContextEvidenceValue](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-input-compliance-logging-business-context-evidence-value.md)> | JSON object with name-value pairs that store information on the business context and evidence that's used in the evaluation.<br>The maximum size for `name` is 100 characters and maximum size for `value` is 1024 characters. | 64.0              |
| `businessOperationsProcessApiName` | String                                                                                                                                                | API name of the business operations process.                                                                                                                                                                                   | 64.0              |
| `complianceMessage`                | String                                                                                                                                                | Reason for a control failure or passed compliance. For example, the interest rate exceeds the maximum rate for veterans.<br>Maximum length is 1024 characters.                                                                 | 63.0              |
| `controlVersionApiName`            | String                                                                                                                                                | API name of the control version.                                                                                                                                                                                               | 64.0              |
| `errorId`                          | String                                                                                                                                                | Error ID for an error related to an evaluation compliance check.                                                                                                                                                               | 64.0              |
| `errorMessage`                     | String                                                                                                                                                | Message for an error that occurs during an evaluation compliance check.                                                                                                                                                        | 64.0              |
| `evaluationTime`                   | Date                                                                                                                                                  | Time when the compliance check is done. If no value is specified, the current time is used.                                                                                                                                    | 64.0              |
| `inContextOf`                      | String                                                                                                                                                | Reference ID (context) for which the control or procedure is used.                                                                                                                                                             | 64.0              |
| `isCompliant`                      | Boolean                                                                                                                                               | Indicates whether the control has passed the compliance check (`true`) or not (`false`).                                                                                                                                       | 64.0              |
| `status`                           | String                                                                                                                                                | Status of the evaluation check.                                                                                                                                                                                                | 64.0              |
| `transactionKey`                   | String                                                                                                                                                | Transaction key to identify the log message.                                                                                                                                                                                   | 64.0              |
