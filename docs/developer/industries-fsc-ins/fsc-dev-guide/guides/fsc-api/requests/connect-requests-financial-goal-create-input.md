---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c6597dd2d80e137c1aa7e7ea714a14872851c4e5a961e1dd9075c16d55425423
title: Financial Goal Create Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-financial-goal-create-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-financial-goal-create-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0aa54679221f426a645841308b1196e35812e0345404447d7ba9617e7ea0e34d
products:
  - Financial Services
---

# Financial Goal Create Input

Input for creating a single financial goal with goal members and funding.

## JSON Example

In this example, `carType`, `role`, and `FSC9__FinancialAccount__c` are custom fields.


```nolang
{
  "financialGoal": {
    "actualAmount": "$1000.00",
    "completionDate": "2024-05-01",
    "initialAmount": "$500.00",
    "description": "Car for commuting",
    "priority": "P1",
    "startDate": "2023-05-01",
    "status": "InProgress",
    "targetAmount": "$50000.00",
    "targetDate": "2024-05-01",
    "name": "Goal1",
    "type": "Auto",
    "customFields": {
      "carType": "New luxury car"
    }
  },
  "financialGoalParties": [
    {
      "accountId": "001xx000003GYyJAAW",
      "customFields": {
        "role": "Auto purchaser"
      }
    },
    {
      "accountId": "001xx000005dJCxYAM",
      "customFields": {
        "role": "Auto purchaser partner"
      }
    }
  ],
  "financialGoalFundings": [
    {
      "amount": 1000,
      "currencyIsoCode": "USD",
      "customFields": {
        "FSC9__FinancialAccount__c": "a0HSG0000000AfJ2AU"
      }
    },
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
|`financialGoal`|[Financial Goal Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-financial-goal-input.md)|Financial Goal data.|At least one required|59.0|
|`financial​GoalFundings`|[Financial Goal Funding Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-financial-goal-funding-input.md)[]|Financial Accounts that fund the Financial Goal.|Optional|60.0|
|`financial​GoalParties`|[Financial Goal Party Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-financial-goal-party-input.md)[]|Goal members to be included in the Financial Goal.|At least one per goal required|59.0|

