---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3c7a881c8198d5a7d07cdaf72f3cfa8d4b0b33736f8df32cfacb2600c0f25e7
title: Decision Table Lookup (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/resources/business-rules-engine/connect-resources-bre-decision-table.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-bre-decision-table.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f1a0094d30f11cd21f189066328d3d0365c968f32f5e9353d872083c925a037
products:
  - Industry Solutions
---

# Decision Table Lookup (POST)

Performs a lookup on a decision table.

## Resource



```nolang
/connect/business-rules/decision-table/${decisionTableId}
```

The {decisionTableId} parameter is the ID of the decision table.

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v55.0/connect
/decision-table/0lDB0000000TNQzMAO
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

55.0

## Requires Chatter

No

## HTTP Methods

POST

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

| Name              | Type                                                                                      | Description                                                                                       | Required or Optional | Available Version |
| ----------------- | ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `conditions`      | [Decision Table Condition](https://developer.salesforce.com/docs/industries/requests/connect-requests-decision-table-condition.md)[] | The list of decision table conditions on which the decision table executes and provides outcomes. | Required             | 55.0              |
| `datasetLinkName` | String                                                                                    | The API name of the dataset link provided as an input for the decision table execution.           | Optional             | 55.0              |

## Response Body for POST

[Decision Table Outcome](https://developer.salesforce.com/docs/industries/responses/connect-responses-decision-table-outcome.md)
