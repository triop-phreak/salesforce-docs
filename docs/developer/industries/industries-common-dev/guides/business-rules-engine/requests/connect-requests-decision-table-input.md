---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 333c9c9b74dda0000386bf9d36c787d70def1638cf65385fc63acf493d480894
title: Decision Table Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/requests/connect-requests-decision-table-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-decision-table-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03090d37e6e38cc75b93af88519a80be35d0f4c9cbce0b68da2624797d82fec6
products:
  - Industry Solutions
---

# Decision Table Input

Input representation of a decision table.

## JSON Example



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
   ],
   "options": {
      "effectiveDate": "2022-12-03T10:15:30Z"
   }
}
```

## Properties

| Name              | Type                                                                                         | Description                                                                                                         | Required or Optional | Available Version |
| ----------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `conditions`      | [Decision Table Condition](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-decision-table-condition.md)[]                   | The list of decision table conditions on which the decision table executes and provides outcomes.                   | Required             | 55.0              |
| `datasetLinkName` | String                                                                                       | The API name of the dataset link provided as an input for the decision table execution.                             | Optional             | 55.0              |
| `options`         | [Decision Table Bulk Lookup Options](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-decision-table-bulk-lookup-options.md) | Lookup options for a versioned CSV decision table. The API ignores these options for any other decision table type. | Optional             | 68.0              |
