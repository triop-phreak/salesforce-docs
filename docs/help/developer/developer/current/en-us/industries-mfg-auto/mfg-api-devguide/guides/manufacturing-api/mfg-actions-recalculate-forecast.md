---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70b91fd63cd374f2ad916d5177820a55cda60add90b665bcd1308433bfb12b9a
title: Recalculate Forecasts Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/mfg-actions-recalculate-forecast.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-actions-recalculate-forecast.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 72bac1380162d88517d84c6e1b070ae4a56f204306fe34ca0a01078cf31ccb6a
products:
  - Manufacturing
---

# Recalculate Forecasts Action

Recalculate forecasts based on orders, opportunity, and sales agreement figures.

**note:** These actions update the forecast data in your Salesforce org. You must perform a database rollback to undo these actions.

For more information about recalculating actual values of an active sales agreement, see [Use Manufacturing Actions in Flow Builder and Process Builder](https://help.salesforce.com/s/articleView?id=ind.admin_manufacturing_standard_invocable_actions.htm&type=5) in Salesforce Help.

This object is available in API version 47.0 and later for users with Manufacturing Cloud license.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/recalculateForecast`

**Formats:** JSON, XML

**HTTP Methods:** GET, HEAD, POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`userId`|ID|The ID of the user. An email is sent to this user when the action is complete.|
|`forecastId`|string|The ID of the forecast for recalculation. Use `ALL` to recalculate all account forecasts.|

## Usage

**Sample Request to recalculate one account forecast**

The following example shows how to recalculate one account forecast:


```nolang
{
"inputs": [{
   "userId":"005xx000001X7QLAA0",
   "forecastId":"0yAxx0000000001EAA"
   }]
}

```

**Sample Request to recalculate all account forecasts**

The following example shows how to recalculate all account forecasts:


```nolang
{
"inputs": [{
   "userId":"005xx000001X7QLAA0",
   "forecastId":"ALL"
   }]
}

```

