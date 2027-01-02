---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a7b19a4aab10a560820300ef4c006b4943b3a448fd37f36cea45c565e54d6fd
title: Financial Goal List Create Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-financial-goal-list-create-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-financial-goal-list-create-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b8a1f00aac1bab8d20a87aabd3cbb519767ce60e4e75176ae6d3c75662d6dfa
products:
  - Financial Services
---

# Financial Goal List Create Input

Input for creating multiple financial goals with goal members.

## JSON Example

In this example, `carType` and `role` are custom fields.


```nolang
{
  "financialGoals": [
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
      ]
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`financialGoals`|[Financial Goal Create Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-financial-goal-create-input.md)[]|List of goals and goal members to be created.|Required|59.0|

