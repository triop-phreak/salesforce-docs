---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 534b6645fbbdf0f0819e8e3ab4fbb08c401732b9ff3c8567a7660218e977cdef
title: Decision Table Execution
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/resources/connect-resources-decision-table-execution.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-decision-table-execution.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba7dcd95cba519317e6d8473f13153bbe1567fcf0ea505c97de36f46e4c147ed
products:
  - Industry Solutions
---

# Decision Table Execution

Execute an active decision table.

## Resource



```nolang
services/data/vXX.X/connect/business-rules/decision-table/lookup/${decisionTableId}
```

## Available Version

51.0

## Requires Chatter

No

## HTTP Methods

POST

## Sample Response body



```nolang
{
   “outcomeType” : “Single Match”,
   "outcomeList" : [
      {
         “values” : {
            “Discount_c”: 5
         }
      }
   ]
}


```

## Request Body for POST

### JSON Example



```nolang
{
   "conditions":[
      {
         "conditionsList":[
            {
               "fieldName":"Product__c",
               "value":"Nike",
               "operator":"Matches"
            },
            {
               "fieldName":"Price__c",
               "value":1000,
               "operator":"GreaterThan"
            }
         ]
      },
      {
         "conditionsList":[
            {
               "fieldName":"Product__c",
               "value":"Adidas",
               "operator":"Matches"
            },
            {
               "fieldName":"Price__c",
               "value":1500,
               "operator":"GreaterThan"
            }
         ]
      }
   ]
}
```

### Properties

| Name              | Type                                                                                   | Description                                                                                       | Required or Optional | Available Version |
| ----------------- | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `conditions`      | [Decision Table Condition](https://developer.salesforce.com/docs/industries/industries-common-dev/requests/connect-requests-decision-table-condition.md)[] | The list of decision table conditions on which the decision table executes and provides outcomes. | Required             | 55.0              |
| `datasetLinkName` | String                                                                                 | The API name of the dataset link provided as an input for the decision table execution.           | Optional             | 55.0              |

## Response Body for POST

[Decision Table Outcome](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-decision-table-outcome.md)
