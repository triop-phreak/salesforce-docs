---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 27b05ade1d8800d692201147320da5b5611193005c23daee6fa8bfead55cbd72
title: Compliance Procedure Evaluation Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/business-apis/requests/connect-requests-compliance-procedure-evaluation-request-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-compliance-procedure-evaluation-request-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25c715dac6b2f2b137088599eb2406c287563d39063b94c9370672ea8ca0c4e5
products:
  - Industry Solutions
---

# Compliance Procedure Evaluation Input

Input representation details of a compliance evaluation request.

## JSON Example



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

## Properties

| Name                         | Type                                                                                                           | Description                                                                                                                                                                                                                                                                                          | Required or Optional | Available Version |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `businessOperations​Process` | String                                                                                                         | API name of the business operations process for the evaluation.                                                                                                                                                                                                                                      | Optional             | 65.0              |
| `evaluations`                | [Compliance Procedure Evaluation Info Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-compliance-procedure-evaluation-info-input.md)[] | Business context to be evaluated.<br>The synchronous evaluation API supports only one business context per validation, whereas the asynchronous evaluation API supports a list of business contexts per validation. Each business context can contain multiple sets of `paramName` and `paramValue`. | Required             | 65.0              |
