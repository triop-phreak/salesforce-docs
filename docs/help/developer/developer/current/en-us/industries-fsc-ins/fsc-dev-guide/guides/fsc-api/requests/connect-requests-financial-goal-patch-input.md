---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93029854cf9f474dfa67df1b21e9697f473998fe770911e2f84264dcfce9b96d
title: Financial Goal Patch Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-financial-goal-patch-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-financial-goal-patch-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7caee421a7cf81a781de997cf3b8c97704fd12d82ddbc70e1ceccf77273cc0a
products:
  - Financial Services
---

# Financial Goal Patch Input

Input for updating a financial goal.

## JSON Example

In this example, `carType`, `role`, and `FSC9__FinancialAccount__c` are custom fields.


```nolang
{
  "financialGoal": {
    "completionDate": "2024-06-01",
    "description": "Cars for commuting",
    "targetAmount": "$55000.00",
    "targetDate": "2024-06-01",
    "customFields": {
      "carType": "New luxury car and used car"
    }
  },
  "addFinancialGoalParties": [
    {
      "accountId": "001xx000003GYyJAAV",
      "customFields": {
        "role": "Auto purchaser daughter"
      }
    }
  ],
  "addFinancialGoalFundings": [
    {
      "amount": 2000,
      "currencyIsoCode": "USD",
      "customFields": {
        "FSC9__FinancialAccount__c": "a0HSG0000000AfJ2AV"
      }
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`addFinancial​GoalFundings`|[Financial Goal Funding Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-financial-goal-funding-input.md)[]|Financial Accounts to be added to the Financial Goal.|Optional|60.0|
|`addFinancial​GoalParties`|[Financial Goal Party Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-financial-goal-party-input.md)[]|Goal members to be added to the Financial Goal.|Optional|59.0|
|`financialGoal`|[Financial Goal Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-financial-goal-input.md)|Financial Goal data.|Required for 59.0, Optional for 60.0|59.0|
|`removeFinancial​GoalFundings`|[Financial Goal Funding Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-financial-goal-funding-input.md)[]|Financial Accounts to be removed from the Financial Goal.|Optional|60.0|
|`removeFinancial​GoalParties`|[Financial Goal Party Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-financial-goal-party-input.md)[]|Goal members to be removed from the Financial Goal.|Optional|59.0|

