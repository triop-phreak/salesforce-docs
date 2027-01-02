---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 29b0686460357106041eaa95f5f1cd99a4816851a5566a3ba56e60f67abd391c
title: Compliance Control Log Value Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/business-apis/requests/connect-requests-compliance-controllog-value-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-compliance-controllog-value-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eef91a3da345ca002152a1b89dca54965bb17dc14fb28dc300713882d51ad43a
products:
  - Industry Solutions
---

# Compliance Control Log Value Input

Input representation of the compliance control logs.

## JSON Example



```nolang
[
  {
  "controlVersionApiName": "LicenseCheckControl_V1",  // change to controlVersionAPIName
  "isCompliant": true, // required
  "inContextOf": "001xx0000ABCDE", // required, its a valid salesforce record
  "status": "SUCCESS", // required ( Static enum )
  "evaluationTime": "2022-10-31T09:00:00.594Z", // optional
  "businessContextAndEvidence": { // optional
  "clientId": "001Z9000002G3ygIAC",
  "advisorId": "005xx0000000000001",
  "productId": "00Pxx0000000000001",
  "acceptableRisk": "true",
  "productRisk": "85"
  },
  "complianceMessage": "Agent has an active license.", //optional
  "transactionKey": "txn1234567890abcde", // optional , Customer generated
  "errorId": "123", // optional
  "errorMessage": "", // optional
  "businessOperationsProcessApiName": "0022..." // optional
  }
]
```

## Properties

| Name                                | Type                                                                                                                                                | Description                                                                                                                                                                                                             | Required or Optional | Available Version |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `businessContext​AndEvidence`       | Map\<String,​ [ComplianceLogging​BusinessContext​EvidenceValueInput](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-compliance-logging-business-context-evidence-value-input.md)> | JSON object with name-value pairs that store information on the business context and evidence used in the evaluation.<br>The maximum size for `name` is 100 characters and maximum size for `value` is 1024 characters. | Optional             | 64.0              |
| `businessOperations​ProcessApiName` | String                                                                                                                                              | API name of the business operations process.                                                                                                                                                                            | Optional             | 64.0              |
| `compliance​Message`                | String                                                                                                                                              | Reason for a control failure or passed compliance. For example, the interest rate exceeds the maximum rate for veterans.<br>Maximum length is 1024 characters.                                                          | Optional             | 64.0              |
| `controlVersion​ApiName`            | String                                                                                                                                              | API name of the control version.                                                                                                                                                                                        | Required             | 64.0              |
| `errorId`                           | String                                                                                                                                              | Error related to an evaluation compliance check.                                                                                                                                                                        | Optional             | 64.0              |
| `errorMessage`                      | String                                                                                                                                              | Message for an error that occurs during an evaluation compliance check.                                                                                                                                                 | Optional             | 64.0              |
| `evaluationTime`                    | String                                                                                                                                              | Time when the compliance check is done. If no value is specified, the current time is used.                                                                                                                             | Optional             | 64.0              |
| `inContextOf`                       | String                                                                                                                                              | Reference ID (context) for which the control or procedure is used.                                                                                                                                                      | Required             | 64.0              |
| `isCompliant`                       | Boolean                                                                                                                                             | Indicates whether the control has passed the compliance check.                                                                                                                                                          | Required             | 64.0              |
| `status`                            | String                                                                                                                                              | Specifies the status of the evaluation check.                                                                                                                                                                           | Required             | 64.0              |
| `transactionKey`                    | String                                                                                                                                              | Transaction key to identify the log message.                                                                                                                                                                            | Optional             | 64.0              |
