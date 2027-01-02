---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d6c3fd61d00aea9818fd1def03b78d1278fca6ab4800b455e498b841702f634
title: Refresh Actuals Calculation Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/mfg-actions-refresh-actuals-calculation.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-actions-refresh-actuals-calculation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 813687cb16bd88b82b83cf8fce001bcad03850efd932d628004f2947f62ceb4a
products:
  - Manufacturing
---

# Refresh Actuals Calculation Action

Refresh actuals calculations for sales agreements for current and past periods.

**note:** These actions update the actuals data in your Salesforce org. You must perform a database rollback to undo these actions.

For information on how the `refreshActualsCalculation` action can be used in a flow, see [Use Manufacturing Actions in Flow Builder and Process Builder](https://help.salesforce.com/s/articleView?id=ind.admin_manufacturing_standard_invocable_actions.htm&type=5) in Salesforce Help.

This object is available in API version 47.0 and later for users with the Manufacturing Sales Agreements permission set.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/refreshActualsCalculation`

**Formats:** JSON, XML

**HTTP Methods:** GET, HEAD, POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`userId`|ID|The ID of the user. An email is sent to this user when the action is complete.|
|`salesAgreementId`|string|The ID of the sales agreement for refreshing actuals.|
|`isCurrentAndFutureSchedules`|boolean|Indicates whether to refresh actuals for the current schedule period only (`false`) or for the current schedule period and future schedules (`true`). When `true`, the number of future schedules is based on the `FutureActCalcSchedules` field on the sales agreement.<br/>If you specify `true` for both `isCurrentAndFutureSchedules` and `isCurrentSchedule`, the action fails with an error.|
|`isCurrentSchedule`|boolean|Indicates whether to refresh actuals for the current period (`true`) or current and past periods (`false`).|

## Usage

**Sample Request**

Here's a sample request for the Refresh Actuals Calculation action.


```nolang
{
"inputs" : [{
"userId" : "005Ws000001Agn0IAC",
"salesAgreementId": "0YAWs0000004FkBOAU",
"isCurrentSchedule": true,
"isCurrentAndFutureSchedules": false
}]
}
```

**Sample Response**

Here's a sample success response for the Refresh Actuals Calculation action.


```nolang
[
  {
    "actionName": "refreshActualsCalculation",
    "errors": null,
    "isSuccess": true,
    "outputValues": {
      "isSuccess": true,
      "message": "Actuals calculation refreshed successfully",
      "recordsProcessed": 15,
      "salesAgreementId": "0YAWs0000004FkBOAU"
    }
  }
]
```

**Error Response**

Here's a sample error response for the Refresh Actuals Calculation action.


```nolang
[
  {
    "actionName": "refreshActualsCalculation",
    "errors": [
      {
        "statusCode": "INVALID_INPUT",
        "message": "Sales Agreement not found or user does not have access",
        "fields": ["salesAgreementId"]
      }
    ],
    "isSuccess": false,
    "outputValues": null
  }
]
```

