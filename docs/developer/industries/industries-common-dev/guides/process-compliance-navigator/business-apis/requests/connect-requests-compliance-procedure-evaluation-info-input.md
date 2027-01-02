---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1e88e01d04d43c48fe101fb33a8848290d5cfbc9d94054df3b3c82287b9dc93
title: Compliance Procedure Evaluation Info Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/business-apis/requests/connect-requests-compliance-procedure-evaluation-info-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-compliance-procedure-evaluation-info-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 58428249354d4a2f454ac260d4aff8052f5704fe86514a4c716412c807598c5d
products:
  - Industry Solutions
---

# Compliance Procedure Evaluation Info Input

Input representation for evaluating a compliance procedure.

## JSON Example



```nolang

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
```

## Properties

| Name              | Type                                                                                                             | Description                                                                                                                                                                          | Required or Optional | Available Version |
| ----------------- | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------- | ----------------- |
| `businessContext` | [Compliance Procedure Business Context Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-compliance-procedure-business-context-input.md)[] | List of parameter names and parameter values that match the validation procedure parameters.<br>You can specify up to 10 business context parameters in the `businessContext` array. | Required             | 65.0              |
| `inContextOf`     | String                                                                                                           | User-provided key to store logs.<br>Maximum length is 20 characters.                                                                                                                 | Required             | 64.0              |
| `transactionKey`  | String                                                                                                           | User-provided transaction key for logging and tracking procedure evaluations originating from external systems. <br>Maximum length is 45 characters.                                 | Optional             | 64.0              |
