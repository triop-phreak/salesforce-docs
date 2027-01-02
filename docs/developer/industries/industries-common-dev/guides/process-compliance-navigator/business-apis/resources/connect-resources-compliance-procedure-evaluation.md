---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d73135f5b8637e597bd4fcd3b452b33f8c9c59f19841b3f54c1a839f353566e
title: Compliance Procedure Evaluation (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/business-apis/resources/connect-resources-compliance-procedure-evaluation.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-compliance-procedure-evaluation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 926d867924dc9cd9beda9117b8a5ce8fc6214ea3be709b184b6ae921fd083ddb
products:
  - Industry Solutions
---

# Compliance Procedure Evaluation (POST)

Evaluate a compliance procedure with a business context.

## Resource



```nolang
/connect/compliance/procedure/{procedureName}/evaluate
```

The {procedureName} parameter is the name of the compliance procedure.

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/compliance/procedure/ValidationProcedure/evaluate
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

64.0

## HTTP Methods

POST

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

[Compliance Procedure Evaluation Response](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-compliance-procedure-evaluation-response-output.md)
