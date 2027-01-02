---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 46e13c0d0adcd3064f7e8111a57218c0e92df74e12efb7734ea0a1506b9d6b6f
title: Decision Table Outcome
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/responses/connect-responses-decision-table-outcome.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-decision-table-outcome.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f8d4d6dd889f0a0cadb2c3c9ff963f4425507f4fa258c1f28895d05830017ccf
products:
  - Industry Solutions
---

# Decision Table Outcome

Output representation of the decision table execution.

## JSON Example



```nolang
{
  "errorCode" : null,
  "errorMessage" : null,
  "outcomeList" : [ {
    "values" : {
      "amount__c" : "399",
      "Name" : "MH 005"
    }
  }, {
    "values" : {
      "amount__c" : "499",
      "Name" : "MH 006"
    }
  }, {
    "values" : {
      "amount__c" : "379",
      "Name" : "MH 007"
    }
  }, {
    "values" : {
      "amount__c" : "1498",
      "Name" : "MH 008"
    }
  }, {
    "values" : {
      "amount__c" : "98",
      "Name" : "MH 009"
    }
  }, {
    "values" : {
      "amount__c" : "251",
      "Name" : "MH 010"
    }
  } ],
  "outcomeType" : "Multiple Matches",
  "successStatus" : true
}

```

## Properties

| Property Name   | Type                                                                              | Description                                                                   | Filter Group and Version | Available Version |
| --------------- | --------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `errorCode`     | Integer                                                                           | The error code if transaction fails for any reason.                           | Small, 55.0              | 55.0              |
| `errorMessage`  | String                                                                            | The error message if transaction fails for any reason.                        | Small, 55.0              | 55.0              |
| `outcomeList`   | [Decision Table Outcome Item](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-decision-table-outcome-item.md)[] | Outcome list that stores two or more outcomes provided by the decision table. | Small, 55.0              | 55.0              |
| `outcomeType`   | String                                                                            | The outcome type after the request is successful.                             | Small, 55.0              | 55.0              |
| `successStatus` | Boolean                                                                           | Indicates the status of the decision table execution.                         | Small, 55.0              | 55.0              |
