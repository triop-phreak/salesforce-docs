---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c4f11ad9e853066ee068b4287daa6b115afa949b4f4d452c198c8a457fe4305
title: Compliance Procedure Evaluation Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/business-apis/responses/connect-responses-compliance-procedure-evaluation-response-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-compliance-procedure-evaluation-response-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: afd4a37f2f8bc3abc1366724f5457985bf57cb7f48e0088fa8477cadd40697f8
products:
  - Industry Solutions
---

# Compliance Procedure Evaluation Response

Output representation of compliance procedure evaluation results.

## JSON Example



```nolang
{
  "complianceProcedureId": "1Naxx0000004GxQCAU",
  "complianceProcedureVersionId": "1Nbxx0000004IceCAE",
  "evaluations": [
    {
      "controls": [
        {
          "complianceControlId": "18Qxx0000004Gz2EAE",
          "complianceControlVersionId": "18txx0000004LM0AAM",
          "complianceMessage": "Compliant as the criteria matched.",
          "errorId": null,
          "errorMessage": null,
          "isCompliant": true,
          "status": "Success"
        },
        {
          "complianceControlId": "18Qxx0000004Hn2EAE",
          "complianceControlVersionId": "18txx0000004N9IAAU",
          "complianceMessage": "Account Not Compliant as it is not from USA",
          "errorId": null,
          "errorMessage": null,
          "isCompliant": false,
          "status": "Success"
        }
      ],
      "errorId": null,
      "errorMessage": null,
      "isCompliant": false,
      "status": "Success",
      "transactionId": "66eef71c-c82c-4f3c-acb2-b5ba592bf4d4",
      "transactionKey": "myKey"
    }
  ]
}
```

## Properties

| Property Name                   | Type                                                                                             | Description                             | Filter Group and Version | Available Version |
| ------------------------------- | ------------------------------------------------------------------------------------------------ | --------------------------------------- | ------------------------ | ----------------- |
| `compliance​ProcedureId`        | String                                                                                           | ID of the compliance procedure.         | Big, 64.0                | 64.0              |
| `complianceProcedure​VersionId` | String                                                                                           | ID of the compliance procedure version. | Big, 64.0                | 64.0              |
| `evaluations`                   | [Compliance Procedure Evaluation](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-compliance-procedure-evaluation-output.md)[] | List of compliance evaluations.         | Big, 64.0                | 64.0              |
