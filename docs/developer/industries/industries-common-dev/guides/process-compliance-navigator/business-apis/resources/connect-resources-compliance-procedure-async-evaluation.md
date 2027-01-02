---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 973d183aad895f4f41dcacc6c6bff256c4c99141df99e0aba29973ed941e17d4
title: Compliance Procedure Async Evaluation (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/business-apis/resources/connect-resources-compliance-procedure-async-evaluation.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-compliance-procedure-async-evaluation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e8069198844f79d845b3b31a6f639378bcd5f3177ecfac26224c7522a6d442f
products:
  - Industry Solutions
---

# Compliance Procedure Async Evaluation (POST)

Asynchronously evaluate a compliance procedure with the business context. The asynchronous results are stored for a maximum of 3 months.

## Resource



```nolang
/connect/compliance/procedure/{procedureName}/evaluation-async
```

The {procedureName} parameter is the name of the compliance procedure.

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/68.0/connect/compliance/procedure/ComplianceValidationProcedure/evaluation-async
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

65.0

## HTTP Methods

POST

## Path parameter for POST

| Parameter Name  | Type   | Description                                                      | Required or Optional | Available Version |
| --------------- | ------ | ---------------------------------------------------------------- | -------------------- | ----------------- |
| `procedureName` | String | API name of the validation procedure to evaluate asynchronously. | Required             | 65.0              |

## Request Body for POST

### JSON Example



```nolang
{
  "businessOperationsProcess": "businessOperationsProcess1234",
  "evaluations": [
    {
      "businessContext": [
        {
          "paramName": "accountId",
          "paramValue": "00100000000AA1"
        },
        {
          "paramName": "clientKycContext",
          "paramValue": "0000000n04dn09g002517551181966037068d70d64004d6d9f83d6629a3135ab"
        }
      ],
      "transactionKey": "uuid-1234-5678-9012-eu",
      "inContextOf": "abc"
    }
  ]
}
```

### Properties

| Name                         | Type                                                                                                                       | Description                                                                                                                                                                                                                                                                                          | Required or Optional | Available Version |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `businessOperations​Process` | String                                                                                                                     | API name of the business operations process for the evaluation.                                                                                                                                                                                                                                      | Optional             | 65.0              |
| `evaluations`                | [Compliance Procedure Evaluation Info Input](https://developer.salesforce.com/docs/industries/industries-common-dev/requests/connect-requests-compliance-procedure-evaluation-info-input.md)[] | Business context to be evaluated.<br>The synchronous evaluation API supports only one business context per validation, whereas the asynchronous evaluation API supports a list of business contexts per validation. Each business context can contain multiple sets of `paramName` and `paramValue`. | Required             | 65.0              |

## Response Body for POST

[Compliance Procedure Async Evaluation](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-compliance-procedure-async-evaluation.md)
