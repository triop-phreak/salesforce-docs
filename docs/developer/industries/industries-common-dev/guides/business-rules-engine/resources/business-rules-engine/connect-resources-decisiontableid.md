---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b6b658730d4cd8d5cbea8d8e659aafb7dba841af6ad0cc84b3949b259b9f0e1
title: Decision Table Invocation (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/resources/business-rules-engine/connect-resources-decisiontableid.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-decisiontableid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7caafc364ae03c1a8489ed5217ad8d8bf9c92d8912ba3a3cac4055770ebe1167
products:
  - Industry Solutions
---

# Decision Table Invocation (POST)

Invoke a decision table by passing multiple input conditions within the same request.

## Resource



```nolang
/connect/business-rules/decision-table/lookup/${decisionTableId}
```

The {decisionTableId} parameter is the ID of the decision table.

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect
/business-rules/decision-table/lookup/${0lDD2000000004NMAQ}
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

58.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Body for POST

### JSON Example



```nolang
{
  "datasetLinkName": "transactionMapping",
  "conditions": [
    {
      "conditionsList": [
        {
          "fieldName": "Product__c",
          "value": "Nike",
          "operator": "Matches"
        },
        {
          "fieldName": "Price__c",
          "value": 1000,
          "operator": "GreaterThan"
        }
      ]
    },
    {
      "conditionsList": [
        {
          "fieldName": "Product__c",
          "value": "Adidas",
          "operator": "Matches"
        },
        {
          "fieldName": "Price__c",
          "value": 1500,
          "operator": "GreaterThan"
        }
      ]
    }
  ],
  "options": {
    "effectiveDate": "2026-01-15T00:00:00Z"
  }
}
```

### Properties

| Name              | Type                                                                                                        | Description                                                                                                         | Required or Optional | Available Version |
| ----------------- | ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `conditions`      | [Decision Table Condition List](https://developer.salesforce.com/docs/industries/requests/connect-requests-decision-table-condition-list-input.md)     | The list of decision table conditions on which the decision table executes and provides outcomes.                   | Required             | 58.0              |
| `datasetLinkName` | String                                                                                                      | The API name of the dataset link provided as an input for the decision table execution.                             | Optional             | 58.0              |
| `options`         | [Decision Table Bulk Lookup Options](https://developer.salesforce.com/docs/industries/requests/connect-requests-decision-table-bulk-lookup-options.md) | Lookup options for a versioned CSV decision table. The API ignores these options for any other decision table type. | Optional             | 67.0              |

## Response Body for POST

[Decision Table Bulk Outcome](https://developer.salesforce.com/docs/industries/responses/connect-responses-decision-table-bulk-outcome.md)
