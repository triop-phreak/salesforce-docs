---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4049fd003c6fdc53d4a01255337951776a934a490cfb94266028115425f52e81
title: Financial Goal Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-financial-goal-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-financial-goal-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b0a4442ff5128ddbd5da395ec1e966d7f1d169a6f8057574f35c37abf35dbcf
products:
  - Financial Services
---

# Financial Goal Input

Input for creating or updating a financial goal.

## JSON Example

In this example, `carType` is a custom field.


```nolang
{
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
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`actualAmount`|String|The amount currently in the account associated with this goal.|Required for create, optional for update|59.0|
|`category`|String|The category of the goal.|Optional|60.0|
|`completionDate`|String|The date at which this goal reaches the `targetAmount`.|Required for create, optional for update|59.0|
|`currencyIsoCode`|String|Currency ISO code for the currency fields.|Optional|60.0|
|`customFields`|Map\<String, Object>|Any custom fields added for a particular banking institution.|Optional|59.0|
|`description`|String|A description of this goal.|Required for create, optional for update|59.0|
|`estimatedSuccessPercent`|String|The success percentage estimated for the financial goal.|Optional|60.0|
|`financialPlanId`|String|The ID of the associated financial plan.|Optional|60.0|
|`frequency`|String|The frequency at which the money is withdrawn. Values are:<ul><li>Monthly</li><li>Weekly</li><li>Annually</li></ul>|Optional|60.0|
|`initialAmount`|String|The starting amount in the account associated with this goal.|Required for create, not editable for update|59.0|
|`name`|String|A name for the goal.|Required for create, optional for update|59.0|
|`priority`|String|The priority of this goal.|Required for create, optional for update|59.0|
|`startDate`|String|The creation date of this goal.|Required for create, not editable for update|59.0|
|`status`|String|The status of this goal's progress.|Required for create, optional for update|59.0|
|`targetAmount`|String|The amount this goal is intended to raise.|Required for create, optional for update|59.0|
|`targetDate`|String|The date at which this goal is intended to reach the `targetAmount`.|Required for create, optional for update|59.0|
|`type`|String|The goal type, for example `Auto` or `Retirement`.|Required for create, optional for update|59.0|

